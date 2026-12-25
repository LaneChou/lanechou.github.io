/* One continuous set of observations, latent forecasts and a sampled task readout. */
window.DiffStory=({D,$,$$,say,marks,surface,smooth,bound})=>{
 const E=D.example,observed=[59,169,279,389],predicted=[389,545,701,857],last=1013;
 const area=1120,height=630;
 const mix=(a,b,t)=>a+(b-a)*t;
 const f=v=>v.toFixed(2),n=(x,y)=>f(x)+','+f(y);
 const l=(x,y,v,size=17,anchor='middle',klass='')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+anchor+'" class="'+klass+'">'+v+'</text>';
 const curve=(vals,x,y,w,h)=>vals.map((v,i)=>(i?'L':'M')+n(x+w*i/(vals.length-1),y-h*v)).join('');
 const arrow=(x1,y1,x2,y2,cls='netWire')=>'<path class="'+cls+'" d="M'+n(x1,y1)+'L'+n(x2,y2)+'" marker-end="url(#arrowUp)"/>';
 function density(full=false){
  const path=E.path;
  return '<svg class="taskDensity" viewBox="0 0 190 88" aria-hidden="true"><path d="M4 5V78H186" class="curveAxes"/>'+
   '<path fill="rgba(29,121,236,.085)" d="'+path+'L186 78H4Z"/><path class="curveTrace" d="'+path+'"/>'+
   (full?'<path class="curvePoint" d="M'+f(4+182*E.point)+' 7V79"/>':'')+'</svg>';
 }
 function matrix(i){
  return '<div class="latentMap">'+E.shades[i].map(c=>'<i style="background:'+c+'"></i>').join('')+'</div>';
 }
 function createDeck(parent){
  const children=[];
  for(let i=0;i<9;i++){
   const b=document.createElement('div'),obs=i<4,task=i===8;
   b.className='flyCard '+(obs?'flyEEG':task?'flyTask':'flyFuture');
   b.dataset.unit=i;b.style.setProperty('--order',String(8-i));
   const title=obs?i*2+'–'+(i+1)*2+' s':task?'Task':'8–N s';
   const media=obs?'<div class="raster">'+marks(true)+'</div>':task?density():matrix(i-4);
   b.innerHTML='<div class="flyFace"><div class="flyHead">'+(obs?'<span>EEG</span>':'')+'<span>'+title+'</span></div>'+media+'</div>';
   if(obs)surface($('.raster',b),i,16);
   parent.prepend(b);children.push(b);
  }
  return children;
 }
 const holder=$('#planes'),moving=createDeck(holder),still=createDeck($('#stillDeck'));
 // Keep the landing pose identical on initial load and when scrolling back.
 function homePose(i){
  const stacked=window.innerWidth<=860;
  if(i<4)return stacked?[14.4+9.25*i,61-6*i,29.8]:[2.1+11.05*i,60.6-5.75*i,34.4];
  if(i===8)return [stacked?94:98.2,13,stacked?18:20];
  return [(stacked?70.8:69.3)+(i-4)*.64,31-(i-4)*1.2,stacked?24:26.5];
 }
 function position(nodes,p,small=false){
  const start=Math.max(0,1-p);
  const group=nodes[0].parentNode;
  group.style.setProperty('--moved',p);
  group.style.setProperty('--home',start);
  group.style.transform='perspective(175cqw) rotateX('+(7*start)+'deg) rotateY('+(-21*start)+'deg) rotateZ('+(-7*start)+'deg)';
  nodes.forEach((b,i)=>{
   const obs=i<4,task=i===8,j=obs?i:i-4;
   const lag=(obs?i:task?3:j)*.028,step=smooth(bound((p-lag)/(1-lag)));
   const [x0,y0,width0]=homePose(i);
   const z0=obs?12-j*7:task?-8:-16-j*3;
   const x1=obs?observed[i]:task?last:predicted[j];
   const y1=obs?559:82;
   const width1=obs?79:task?128:78;
   const compact=small&&tight();
   const xm=obs?[46,135,224,313][i]:task?320:[73,132,191,250][j];
   const tx=mix(x0,compact?xm*100/360:x1*100/area,step),ty=mix(y0,compact?(obs?462:103)*100/525:y1*100/height,step);
   const bounce=Math.sin(step*Math.PI);
   const dw=mix(width0,compact?(obs?57:task?62:45)*100/360:width1*100/area,step);
   b.style.left=f(tx+(obs?-3.4:2.2)*bounce)+'%';
   b.style.top=f(ty+(obs?5:-5)*bounce)+'%';
   b.style.width=f(dw)+'%';
   b.style.transform='translate3d(-50%,-50%,'+f(z0*(1-step))+'cqw) rotateZ('+f((j-1.5)*bounce*1.5)+'deg)';
   b.style.setProperty('--small',String(step));b.style.setProperty('--big',String(1-step));
   b.style.zIndex=String(task?10:9-i);
  });
 }
 function chip(x,y,w,h,name,kind='flowNode',size=18){
  return '<g class="'+kind+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13"/>'+l(x+w/2,y+h/2+size*.34,name,size,'middle','chipWord')+'</g>';
 }
 function symbol(x,y,i,hat=false,action=false){
  const letter=action?'a':'z';
  return '<g transform="translate('+x+' '+y+')" class="'+(hat?'symbolPred':'symbolObs')+'">'+
   '<text x="-4" y="0" text-anchor="middle" style="font:italic 24px Georgia,serif">'+letter+'</text>'+
   l(7,4,i,14)+(hat?'<path d="M-8 -15l5 -4 5 4" fill="none" stroke="currentColor" stroke-width="1.5"/>':'')+'</g>';
 }
 function token(x,y,muted){
  return '<g class="'+(muted?'tokenGhost':'tokenSolid')+'">'+[-1,0,1].map(k=>'<rect x="'+(x+k*18-7)+'" y="'+y+'" width="14" height="14" rx="3"/>').join('')+'</g>';
 }
 function architecture(){
  let drawing='<svg class="networkSvg" viewBox="0 0 1120 630" role="img" aria-label="'+say('从四段观测脑电生成未来脑状态并估计当前任务','Four EEG inputs, forecast latents and a current task prediction')+'">';
  drawing+='<defs><marker id="arrowUp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1L8 5L1 9" fill="none" stroke="#849ab4" stroke-width="1.55" stroke-linecap="round"/></marker>'+
   '<marker id="arcHead" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M2 1L10 6L2 11" fill="none" stroke="#2071d4" stroke-width="1.9" stroke-linecap="round"/></marker>'+
   '<linearGradient id="barBlue"><stop stop-color="#e1f0ff"/><stop offset="1" stop-color="#f2f8ff"/></linearGradient></defs>';
  drawing+=l(5,49,'DiffEEG',17,'start','netKicker')+l(4,106,say('模型架构','Architecture'),45,'start','netHeading');
  drawing+=l(5,153,say('每 2 秒脑电编码为一个状态。','Each state encodes 2 s of EEG.'),17.4,'start','netCaption');
  drawing+=l(5,182,say('模型根据已观测序列预测未来','Predicted future states inform'),17.4,'start','netCaption');
  drawing+=l(5,211,say('脑状态，辅助估计当前任务。','the current task estimate.'),17.4,'start','netCaption');
  drawing+=l(623,20,say('未来脑状态','Future EEG states'),17,'middle','netLead')+l(last,20,say('当前任务','Current task'),17,'middle','netLead');
  drawing+=chip(325,177,596,47,say('脑状态流','State flow'))+chip(940,177,148,47,say('任务流','Task flow'));
  drawing+=arrow(921,200,937,200);
  for(let i=0;i<4;i++){
   const x=predicted[i];
   drawing+=l(x,148,(8+2*i)+'–'+(10+2*i)+' s',15.5,'middle','netCaption');
   drawing+=arrow(x,177,x,154);
  }
  drawing+=l(last,147,'0–8 s',15.5,'middle','netCaption')+arrow(last,177,last,154);
  drawing+=chip(5,289,1082,63,say('因果 Transformer','Causal Transformer'),'timeNode',22);
  drawing+=chip(5,442,440,51,say('预训练 ViT','Pretrained ViT')+'   ·   DINO + iBOT','visionNode',18);
  const all=[...observed,predicted[1],predicted[2],predicted[3],last];
  all.forEach((x,i)=>{
   drawing+=arrow(x,380,x,355)+token(x,383,i>=4)+'<g class="'+(i>=4?'predictedWord':'observedWord')+'">'+symbol(x,422,i+1,i>=4)+'</g>';
   if(i<4){
    drawing+=arrow(x,442,x,430)+arrow(x,511,x,495);
    drawing+=l(x,619,(i*2)+'–'+(i*2+2)+' s',16,'middle','netCaption');
   }
  });
  for(let k=0;k<5;k++){
   const x=all[3+k];
   drawing+=arrow(x,289,x,270)+arrow(x,240,x,226);
   drawing+='<g class="netOut">'+symbol(x,263,k===4?4:5+k,true,k===4)+'</g>';
   if(k!==4){
    const to=all[4+k];
    drawing+='<path class="feedbackArc" marker-end="url(#arcHead)" d="M'+n(x+25,254)+'C'+n(x+97,261)+' '+n(to-39,307)+' '+n(to-20,375)+'"/>';
   }
  }
  drawing+='<g transform="translate(536 481)"><path d="M0 0h549" stroke="#d8e0eb"/>'+
    l(0,38,say('观测脑电','Observed EEG'),17,'start','netLead')+l(548,38,say('4 段 × 2 秒','4 × 2 s'),17,'end','netCaption')+
    l(0,79,say('每段输入','Each input'),17,'start','netLead')+l(548,79,'79 × 64 × 64',17,'end','netCaption')+
    l(0,120,say('任务输出','Task output'),17,'start','netLead')+l(548,120,say('情绪类别或警觉性','Emotion or vigilance'),17,'end','netCaption')+'</g></svg>';
  $('#blueprintBase').innerHTML=drawing;
 }
 function spectrum(){
  $('#spectrumProcess').innerHTML='<div class="traceLab"><div class="diagramLabel">'+say('原始脑电','Raw EEG')+'</div>'+
  '<img src="assets/trace.png" alt=""><div class="traceTimes"><span>0 s</span><span>2 s</span></div></div>'+
  '<div class="fftMarker"><span>FFT</span><svg viewBox="0 0 20 32"><path d="M10 1v29m-7-7 7 7 7-7"/></svg></div>'+
  '<div class="powerLab"><div class="diagramLabel">'+say('逐电极功率谱','Electrode spectra')+'</div>'+
  '<button type="button" id="powerField" aria-label="'+say('选择频率','Choose a frequency')+'"><img src="assets/power.png" alt=""><i></i></button>'+
  '<div class="traceTimes"><span>1 Hz</span><span>40 Hz</span></div></div>'+
  '<svg class="powerWire" viewBox="0 0 100 90" aria-hidden="true"><path d="M3 79H22Q38 79 38 63V34Q38 18 54 18H96m-10-10 10 10-10 10"/></svg>'+
  '<div class="imageLab"><div class="diagramLabel">'+say('频谱头皮图','Scalp map')+'</div><div class="stackedRaster">'+
  '<i class="raster"></i><i class="raster"></i><i class="raster">'+marks(true)+'</i></div>'+
  '<div class="freqCaption"><b>16 Hz</b><span>64 × 64</span></div></div>';
  const power=$('#powerField');
  const pick=e=>{
   const box=power.getBoundingClientRect();
   $('#exactHz').value=1+.5*bound(Math.floor((e.clientX-box.left)/box.width*79),0,78);
   tune();
  };
  power.onpointerdown=e=>{power.setPointerCapture(e.pointerId);pick(e)};
  power.onpointermove=e=>{if(power.hasPointerCapture(e.pointerId))pick(e)};
  power.onclick=e=>{if(!e.detail)$('#exactHz').focus({preventScroll:true})};
  power.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const slider=$('#exactHz');slider.value=+slider.value+(e.key==='ArrowLeft'?-.5:.5);tune()}};
  tune();
 }
 function tune(){
  const freq=+$('#exactHz').value,frac=(freq-1)/39;
  $('#hzReadout').textContent=freq+' Hz';
  $('#exactHz').style.setProperty('--sp',100*frac+'%');
  $('#exactHz').setAttribute('aria-valuetext',freq+' Hz');
  $('#powerField i').style.left=(.5+(freq-1)*2)/79*100+'%';
  $('#powerField').setAttribute('aria-label',say('功率谱','Power spectrum')+' · '+freq+' Hz');
  $('.freqCaption b').textContent=freq+' Hz';
  $$('.stackedRaster .raster').forEach((b,i)=>{
    const dir=freq>39?-1:1;
    surface(b,0,freq+dir*(2-i)*.5);
  });
 }
 $('#exactHz').oninput=tune;
 function flow(){
  $('#forecastDemo').innerHTML='<div class="glassTitle"><b>'+say('未来脑状态','Future EEG states')+'</b><span>8–16 s</span></div>'+
   '<div class="demoStates">'+E.shades.map((v,i)=>'<div>'+matrix(i)+'<span>'+(8+2*i)+'–'+(10+2*i)+' s</span></div>').join('')+'</div>'+
   '<div class="flowConnector">'+say('脑状态流','State flow')+'<svg viewBox="0 0 30 20" aria-hidden="true"><path d="M1 10H28m-7-7 7 7-7 7"/></svg>'+say('任务流','Task flow')+'</div>'+
   '<div class="demoDist"><div class="sampleValue"><b>'+say('闭眼时间占比','PERCLOS')+'</b><strong>'+E.point.toFixed(4)+'</strong><small>0–8 s</small></div>'+
   '<div class="demoCurve">'+density(true)+'<div class="traceTimes"><span>0</span><span>1</span></div></div></div>';
 }
 function compact(){
  const src=[46,135,224,313],target=[73,132,191,250,320];
  let s='<svg class="mobileNet" viewBox="0 0 360 525" role="img" aria-label="'+say('DiffEEG 模型架构','DiffEEG architecture')+'">'+
   l(180,27,say('模型架构','Architecture'),26,'middle','netHeading')+
   l(161,68,say('未来脑状态','Future EEG states'),13,'middle','netLead')+
   l(319,68,say('当前任务','Task'),13,'middle','netLead');
  s+=chip(44,169,234,32,say('脑状态流','State flow'),'flowNode',13)+chip(286,169,69,32,say('任务流','Task flow'),'flowNode',12);
  s+=chip(6,254,348,39,'','mobileTime',16)+l(61,270,say('因果','Causal'),12,'middle','netLead')+
     l(61,285,'Transformer',13,'middle','netLead');
  s+=chip(6,367,348,38,say('预训练 ViT','Pretrained ViT')+' · DINO + iBOT','visionNode',15);
  s+=l(39,334,'z₁ … z₄',15)+arrow(39,321,39,297)+arrow(39,366,39,344);
  for(let j=0;j<5;j++){
   const x=target[j];
   s+=l(x,145,j<4?(8+2*j)+'–'+(10+2*j)+' s':'0–8 s',10.5,'middle','netCaption')+
    arrow(x,168,x,150)+arrow(x,253,x,239)+arrow(x,220,x,204)+
    '<g class="netOut" transform="translate('+x+' 232) scale(.74)">'+symbol(0,0,j===4?4:5+j,true,j===4)+'</g>';
   if(j===4)continue;
   const tx=target[j+1],a=src[j];
   s+=arrow(tx,318,tx,298)+'<g class="predictedWord" transform="translate('+tx+' 335) scale(.74)">'+symbol(0,0,j+5,true)+'</g>'+
    '<path d="M'+(x+9)+' 225C'+(x+44)+' 231 '+(tx-20)+' 280 '+(tx-12)+' 318" class="feedbackArc" marker-end="url(#arcHead)"/>'+
    l(a,510,(2*j)+'–'+(2*j+2)+' s',13,'middle','netCaption')+arrow(a,426,a,409);
  }
  s+='<path d="M43 350h277" stroke="#dee7f2"/></svg>';
  const defs=$('.networkSvg defs').outerHTML.replaceAll('arrowUp','compactWire').replaceAll('arcHead','compactArc').replaceAll('barBlue','compactBar');
  $('#compactArch').innerHTML=s.replaceAll('arrowUp','compactWire').replaceAll('arcHead','compactArc').replace('><text','>'+defs+'<text');
 }
 const mobileQuery=matchMedia('(max-width:700px)');
 const tight=()=>mobileQuery.matches;
 let mobileWaypoints=null;
 function trackSmall(){
  const frame=$('#deck'),middle=$('#blueprint');
  if(!mode||matchMedia('(prefers-reduced-motion:reduce)').matches){
   mobileWaypoints=null;middle.classList.remove('mobileLanding');return;
  }
  const origin=frame.getBoundingClientRect(),arrival=middle.getBoundingClientRect();
  const bodyTop=window.scrollY;
  const a=origin.top+bodyTop+origin.height*.5;
  const b=arrival.top+bodyTop+arrival.height*.5;
  if(b-a<40)return;
  const target=still.map(card=>{
   const rect=card.getBoundingClientRect();
   return {x:rect.left+rect.width/2-origin.left,y:rect.top+rect.height/2-origin.top,w:rect.width};
  });
  mobileWaypoints={a,b,target,w:origin.width,h:origin.height};
  middle.classList.add('mobileLanding');
 }
 function smallMotion(scrollCenter){
  if(!mode||!mobileWaypoints)return;
  const {a,b,target,w,h}=mobileWaypoints;
  const p=smooth(bound((scrollCenter-a)/(b-a)*1.38-.18));
  if(p===prev)return;
  prev=p;
  const diagram=$('#blueprintBase'),assembly=$('#compactArch');
  const alpha=smooth(bound((p-.62)/.38));
  diagram.style.opacity=assembly.style.opacity=alpha;
  $('#deck .deckFoot').style.opacity=String(1-smooth(bound(p*4)));
  $('#intro .more').style.opacity=String(1-smooth(bound(p*6)));
  if(p<=0){position(moving,0);return}
  position(moving,p);
  moving.forEach((card,i)=>{
   const end=target[i];
   const [startX,startY,width]=homePose(i);
   card.style.left=f(mix(startX*w/100,end.x,p))+'px';
   card.style.top=f(mix(startY*h/100,end.y,p))+'px';
   card.style.width=f(mix(width*w/100,end.w,p))+'px';
  });
 }
 function remeasure(){
  position(still,1,true);
  prev=-1;
  if(mode){trackSmall()}
  if(!mobileWaypoints){
   $('#compactArch').style.opacity=$('#blueprintBase').style.opacity='';
   $('#intro .more').style.opacity='';
  }
 }
 let mode=false,prev=-1;
 function staticMode(v){
  mode=v;prev=-1;position(moving,0);position(still,1,true);
  $('#deck .deckFoot').style.opacity='1';
 }
 function progress(i,q){
  if(mode)return;
  const p=i===0?q:1;
  if(p!==prev){
   position(moving,p);
   $('#deck .deckFoot').style.opacity=String(1-smooth(bound(p*3.6)));
   prev=p;
  }
 }
 function language(){
  for(const deck of [moving,still])$('.flyHead span',deck[8]).textContent=say('任务','Task');
  architecture();compact();spectrum();flow();
 }
 return {static:staticMode,progress,language,remeasure,smallMotion};
};
