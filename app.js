'use strict';
let region='All regions',method='Portfolio example',clean=false,issuesOnly=true;
const methods=['Portfolio example','Last observed','Linear trend'];
function render(){
  const data=Model.series(region);
  const current=data[7], previous=data[6], change=current-previous;
  if(page===0){
    show('Reported cases by week','A fictional eight-week series for exploring historical COVID-19 data.',
      metrics([['Week 8',current,region],['Week 7',previous,region],['Weekly change',(change*100/previous).toFixed(1)+'%',Math.abs(change)+(change<=0?' fewer':' more')+' reports']])+
      pair(panel('Weekly observations',chart(data.map((v,i)=>['W'+(i+1),v]),'Reports')+
        '<p>Peak in week '+(data.indexOf(Math.max(...data))+1)+'. This view uses the checked series.</p>'),
        panel('Regional comparison · W8',bars(Model.regions.map(r=>['Region '+r,Model.series(r)[7]]))+
          '<p>The regional bars show all three areas for context.</p>'+actions(go('Review source data',1))),'wide'),
      choose('Series','region',['All regions',...Model.regions],region));
  }else if(page===1){
    const audited=Model.audit(clean?Model.rows:Model.raw);
    const flagged=audited.filter(r=>r.status!=='Keep');
    show('Check the input series','Compare the raw extract with a separately supplied, checked sample.',
      pair(panel(clean?'Checked series':'Raw extract',actions(button(issuesOnly?'Show all rows':'Issues only','issues'))+
        ((issuesOnly?flagged:audited).length?table(['Week','Region','Count','Status'],(issuesOnly?flagged:audited)
          .map(r=>[r.week,r.region,r.count??'—',pill(r.status)])):'<p>No issues in this sample.</p>')),
        panel('Review notes',row('Rows',audited.length)+row('Flagged',flagged.length)+
          '<p>Region A has two week 6 records and a blank in week 7. The reference file confirms a single count of 44 and restores 38 in week 7.</p><p>In an actual dataset, verify corrections with the source owner before replacing missing values.</p>'+
          actions(go('Review forecast',2)))),button(clean?'View raw extract':'View checked data','clean','primary'));
  }else{
    const series=Model.series();
    const training=series.slice(0,6),actual=series.slice(6);
    const pred=method===methods[0]?[102,94]:Model.forecast(training,method);
    const {errors,mae}=Model.compare(actual,pred);
    show('A forecast against history','All regions · Weeks 1–6 for training, weeks 7–8 for evaluation.',
      pair(panel('All regions · training period',chart(training.map((v,i)=>['W'+(i+1),v]),'Training counts')+
        '<p>'+(method===methods[0]?'The portfolio example uses two fixed predictions. Change the method to fit a baseline.':'This baseline uses only the first six observations.')+'</p>'),
        panel('Later observations',table(['Week','Actual','Forecast','Error'],actual.map((v,i)=>[i+7,v,pred[i],errors[i]]))+
          row('Mean absolute error',mae.toFixed(1)+' cases')+
          '<p>Positive errors mean the estimate was too high. These are historical examples on fictional data.</p>')),
      choose('Method','method',methods,method));
  }
}
function act(action){
  if(action==='clean') clean=!clean;
  if(action==='issues') issuesOnly=!issuesOnly;
  render();
}
document.addEventListener('change',e=>{
  if(e.target.name==='method') method=e.target.value;
  if(e.target.name==='region') region=e.target.value;
  render();
});

render();
