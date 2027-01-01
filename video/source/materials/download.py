"""Download the BlenderKit materials listed in materials.json into blend/.  usage: download.py [name...]
The .blend files are left out of this repository to be safe: 12 of the 19 are under BlenderKit's Royalty Free licence, which does not allow reselling the assets."""
import json, os, subprocess, sys, uuid
HERE = os.path.dirname(os.path.abspath(__file__)); M = json.load(open(HERE + '/materials.json')); scene = str(uuid.uuid4()); os.makedirs(HERE + '/blend', exist_ok=True)
def get(url): return json.loads(subprocess.run(['curl', '-sf', '--max-time', '30', url], capture_output=True, text=True, check=True).stdout)
def fetch(name, out, kind):
    r = get('https://www.blenderkit.com/api/v1/search/?query=asset_base_id:' + M[name]['asset_base_id'])['results'][0]
    url = next(f['downloadUrl'] for f in r['files'] if f['fileType'] == kind); p = get(url + '?scene_uuid=' + scene)['filePaths']
    u = next(q['url'] for q in p if 'blenderkit.com' in q['url'])
    subprocess.run(['curl', '-sf', '--max-time', '300', '-o', f'{HERE}/blend/{out}.blend', u], check=True); print(out, r['name'], '|', r['license'], '|', round(os.path.getsize(f'{HERE}/blend/{out}.blend') / 1e6, 1), 'MB', flush=True)
for n in sys.argv[1:] or list(M) + ['brick4k']:
    if n == 'brick4k': fetch('brick', n, 'resolution_4K')              # the close-up wall needs more detail
    else: fetch(n, n, M[n]['file'])
