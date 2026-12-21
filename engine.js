'use strict';
const Model = (()=>{
  const regions=['A','B','C'];
  const values=[[16,13,11],[19,18,15],[26,22,18],[25,21,18],[32,31,24],[44,38,30],[38,31,27],[35,27,22]];
  const rows=values.flatMap((counts,i)=>counts.map((count,j)=>({week:i+1,region:regions[j],count})));
  const raw=rows.map(r=>r.week===7 && r.region==='A'?{...r,count:null}:r).concat({...rows[15]});
  function audit(data){
    const keys=new Set();
    return data.map(row=>{
      const key=row.week+'-'+row.region;
      const status=keys.has(key)?'Duplicate':row.count==null?'Missing':
        !Number.isInteger(row.count)||row.count<0?'Invalid':'Keep';
      keys.add(key);
      return {...row,status};
    });
  }
  function series(region='All regions'){
    return values.map(v=>regions.includes(region)?v[regions.indexOf(region)]:v.reduce((a,b)=>a+b,0));
  }
  function forecast(training,method){
    if(training.length<3 || training.some(v=>!Number.isFinite(v))) throw Error('Incomplete training series');
    const n=training.length;
    const mean=training.reduce((a,b)=>a+b,0)/n;
    const mid=(n-1)/2;
    const slope=training.reduce((s,y,i)=>s+(i-mid)*(y-mean),0)/(n*(n*n-1)/12);
    if(method==='Last observed') return [training[n-1],training[n-1]];
    if(method==='Linear trend') return [n,n+1].map(x=>Math.max(0,Math.round(mean+(x-mid)*slope)));
    throw Error('Unknown method');
  }
  function compare(actual,predicted){
    if(!actual.length||actual.length!==predicted.length) throw Error('Mismatched windows');
    const errors=predicted.map((p,i)=>p-actual[i]);
    return {errors,mae:errors.reduce((n,e)=>n+Math.abs(e),0)/actual.length};
  }
  return {regions,rows,raw,audit,series,forecast,compare};
})();
if (typeof module !== 'undefined') module.exports = Model;
