"""Build compact night-time flow records from the public Utah dataset (HydroShare, CC BY 4.0).
Input: folder with the 31 raw files siteNNNqc_data.csv (columns Time, Pulses; one record per 4 s) and sites.csv.
Output: nights index + sparse table of every non-zero 4-s record between 22:00 and 06:00 on complete nights.
A night is complete if >=99% of its 7,200 records exist and no gap is longer than 60 s."""
import sys,glob,re,gzip,numpy as np,pandas as pd
from multiprocessing import Pool
def one(f):
    site=int(re.search(r'site(\d+)',f)[1]); d=pd.read_csv(f,parse_dates=['Time'])
    t=d['Time'].values.astype('datetime64[s]').astype('int64'); p=d['Pulses'].values
    idx=[]; rows=[]
    for start in range(int((t.min()//86400)*86400-2*3600),int(t.max()),86400):
        end=start+8*3600; i,j=np.searchsorted(t,[start,end]); tt=t[i:j]; pp=p[i:j]
        if len(tt)<0.99*7200 or np.diff(np.r_[start,tt,end]).max()>60: continue
        u=pp>0; gap=np.diff(np.r_[start,tt[u],end]).max()
        night=str(np.datetime64(start,'s'))[:10]
        idx.append((site,night,len(tt),int(u.sum()),int(pp.sum()),int(gap)))
        rows+= [(site,night,int(a-start),int(b)) for a,b in zip(tt[u],pp[u])]
    return idx,rows
if __name__=='__main__':
    src,out=sys.argv[1],sys.argv[2]
    with Pool(8) as P: R=P.map(one,sorted(glob.glob(src+'/qc/*.csv')))
    s=pd.read_csv(src+'/sites.csv')[['SiteID','City','N_Residents','IrrigationType','MeterBrand','MeterSize','MeterResolution','N_Bathrooms','YearBuilt']].rename(columns={'SiteID':'site','MeterResolution':'gal_per_pulse'})
    s['MeterSize']=s['MeterSize'].replace({'8-May':'5/8'})   # spreadsheet-mangled value in the source file
    idx=pd.DataFrame([r for a,_ in R for r in a],columns=['site','night_start_date','n_records','n_records_with_flow','pulses','longest_no_flow_gap_s']).merge(s,on='site')
    idx['gallons']=(idx.pulses*idx.gal_per_pulse).round(4); idx['has_6h_no_flow_window']=idx.longest_no_flow_gap_s>=21600
    idx.to_csv(out+'/utah_nights_index.csv',index=False)
    fl=pd.DataFrame([r for _,b in R for r in b],columns=['site','night_start_date','seconds_after_22h','pulses'])
    fl.to_csv(out+'/utah_night_flow_sparse.csv.gz',index=False,compression='gzip')
    print('nights',len(idx),'share with 6h no-flow window %.1f%%'%(100*idx.has_6h_no_flow_window.mean()),'nonzero records',len(fl))
