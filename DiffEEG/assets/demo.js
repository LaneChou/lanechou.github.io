(() => {
 const examples={"seed":{"eeg":[[2,1,0],[2,1,0]]},"deap":{"eeg":[[[0,0],[1,0],[1,0]],[[0,0],[1,0],[1,0]]],"fusion":[[[1,0],[1,1],[1,0]],[[1,1],[1,1],[1,0]]]},"vig":{"eeg":[[0.3674,0.2667,0.9377],[0.4586,0.4172,0.8824]],"raw":[[0.3311,0.3621,0.9159],[0.3519,0.313,0.9121]],"fusion":[[0.2254,0.4128,0.776],[0.2841,0.432,0.9576]]}};
(() => {
 'use strict';
 const $=id=>document.getElementById(id);
 const say=(cn,en)=>document.documentElement.lang==='en'?en:cn;
 const tasks=['seed','deap','vig'], names=['SEED','DEAP','SEED-VIG'];
 const controls=['xpDataset','xpSize','xpSample'];
 const choices=[2,0,0], arms=['eeg','fusion','fusion'];
 const armTitle=(i,k)=>k==='eeg'?say('纯 EEG','EEG only'):k==='raw'?
  say('EEG + 原始眼电与额部信号','EEG + raw EOG and frontal signals'):
  i===1?say('EEG + 眼电与肌电','EEG + EOG and EMG'):
  say('EEG + 原始眼电、额部信号及发布眼电','EEG + raw EOG, frontal signals and released EOG');
 function draw(){
  const [i,m,s]=choices,d=tasks[i],model=m?'M':'S',arm=arms[i],ds=examples[d];
  for(const [n,k] of controls.entries())Array.from($(k).children).forEach((b,j)=>b.setAttribute('aria-pressed',String(choices[n]===j)));
  const select=$('xpArm');
  select.replaceChildren(...Object.keys(ds).map(k=>new Option(armTitle(i,k),k,false,k===arm)));
  select.disabled=select.length===1;
  const seconds=[160,58,8][i],channels=[60,32,17][i];
  $('xpContext').textContent=names[i]+' · '+channels+say(' 通道脑电',' EEG channels');
  $('xpModel').textContent='ViT-'+model+'/8';
  $('xpMaps').style.backgroundPosition='center '+(100*(i*3+s)/8)+'%';
  $('xpMaps').setAttribute('aria-label',names[i]+say(' 的 4 张 16 Hz 频谱头皮图',' · Four 16 Hz scalp maps'));
  $('xpTimes').innerHTML=Array.from({length:4},(_,n)=>'<span>'+(seconds-8+n*2)+'–'+(seconds-6+n*2)+' s</span>').join('');
  const value=ds[arm][m][s],answer=(title,out)=>'<div><span>'+title+'</span><strong>'+out+'</strong></div>';
  const levels=say(['低','高'],['Low','High']);
  $('xpAnswer').innerHTML=i===2?answer(say('闭眼时间占比','PERCLOS'),value.toFixed(4)):
    i===1?answer(say('效价','Valence'),levels[value[0]])+answer(say('唤醒度','Arousal'),levels[value[1]]):
    answer(say('情绪','Emotion'),say(['消极','中性','积极'],['Negative','Neutral','Positive'])[value]);
  $('xpNote').textContent=i===2?
   say('模型根据当前 8 秒的信号和历史信息估计闭眼时间占比。每张图对应 2 秒脑电。','The model estimates PERCLOS from this eight-second window and preceding context. Each map covers two seconds.'):
   say('模型读取试次前 '+seconds+' 秒的信号。图中展示这段输入最后 8 秒的脑电，每张图对应 2 秒。','The model uses the first '+seconds+' seconds of the trial. The maps show the final eight seconds of this input in two-second intervals.');
 }
 controls.forEach((key,n)=>{
  const items=Array.from($(key).children);
  items.forEach((b,j)=>{
   b.type='button';
   b.onclick=()=>{choices[n]=j;draw()};
   b.onkeydown=e=>{
    const step=({ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1})[e.key];
    if(!step)return;
    e.preventDefault();
    const next=items[(j+step+items.length)%items.length];next.focus({preventScroll:true});next.click();
   };
  });
 });
 $('xpArm').onchange=e=>{arms[choices[0]]=e.currentTarget.value;draw()};
 $('toExample').onclick=()=>{choices.splice(0,3,2,0,0);arms[2]='fusion';draw()};
 $('xpFromResult').onclick=()=>{
  const selected=id=>Array.from($(id).children).findIndex(el=>el.getAttribute('aria-pressed')==='true');
  choices.splice(0,3,selected('tasks')-2,selected('backbone'),0);
  arms[choices[0]]=choices[0]?'fusion':'eeg';draw();
 };
 window.addEventListener('eeg-language',draw);
 draw();
})();

})();
