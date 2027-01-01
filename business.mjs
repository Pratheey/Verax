const price=45
const bundledCost=18
const field=(id,label,value,min,max,step=1)=>`<label for="${id}">${label}<input type="number" id="${id}" name="${id}" value="${value}" min="${min}" max="${max}" step="${step}" required></label>`
const model=(name,fields,caption)=>`<form class="calc business-model" data-model="${name}">
<div class="model-inputs">${fields.join('')}</div>
<output aria-live="polite"></output>
<button type="reset" class="outline">Reset assumptions</button>
<p>${caption}</p>
</form>`
export const breakEvenCalculator=model('break-even',[
 field('break-price','Price per event ($)',price,0,10000,.01),
 field('break-cost','Variable cost per event ($)',bundledCost,0,10000,.01),
 field('break-fixed','Annual fixed expenses ($)',29500,0,10000000),
 field('break-volume','Annual events',1800,0,1000000)
 ],'The $29,500 default is an illustrative assumption inferred from an earlier break-even estimate.')
