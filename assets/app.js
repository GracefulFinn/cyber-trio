'use strict';
const $=s=>document.querySelector(s);
const paths={
 sound:'M11 4 5.5 9H2v6h3.5l5.5 5z M15 8a6 6 0 0 1 0 8 M18 5a10 10 0 0 1 0 14',
 mute:'M11 4 5.5 9H2v6h3.5l5.5 5z M16 9l6 6m0-6-6 6',
 full:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5',
 exit:'M8 4v5H3m18 0h-5V4M3 15h5v5m8 0v-5h5',
 stats:'M5 20v-7h3v7zM11 20V4h3v16zM17 20V9h3v11z',
 reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
 down:'M6 9l6 6 6-6',close:'M6 6l12 12M6 18 18 6',check:'m4 12 5 5 11-11',
 smoke:'M2 12h16a3 3 0 1 0-3-3 M3 8h6a2.5 2.5 0 1 0-2.5-2.5 M5 16h9a2.5 2.5 0 1 1-2.5 2.5',
 drink:'M4 4h12v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM16 7h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-3M8 9v6m4-6v6',
 bite:'M3 12q5-6 7-6 1 0 2 1 1-1 2-1 2 0 7 6-4 6-9 6t-9-6Zm1 0q4-2 8-1 4-1 8 1-4 2-8 1-4 1-8-1Z',
 plus:'M5 12h14M12 5v14'
};
function svg(key,size=20){
 return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[key]+'"/></svg>';
}
const openingLabels=['开盒点火','开瓶倒酒','撕袋取果'];
const durations=[1280,1370,920];
let bagWinChance=.1;
const beers=[10,11,12,13,14,15,17];
const drinkOrder=[...beers,5,6,7,8,9,1];
const mixed=s=>Art.drinks[s.flavor].cocktail;
const isGum=s=>s.flavor===Art.gumFlavor;
const isCigar=s=>s.flavor===Art.cigarFlavor;
// Chew strength can reach zero. Only spitting out the piece sets empty.
const canUse=(i,s)=>i===2?!s.empty:s.left>0;
const packOrder=[0,1,2,4,6,7,8,10,11,5];
for(let index=packOrder.length-1;index>0;index--){
 const other=Math.floor(Math.random()*(index+1));
 [packOrder[index],packOrder[other]]=[packOrder[other],packOrder[index]];
}
const config=[
 {name:'香烟',meter:'剩余烟量',primary:'吸一口',secondary:'弹烟灰',icon:'smoke',unit:'口',label:'吸烟'},
 {name:'酒水',meter:'杯中余量',primary:'喝一口',secondary:'满上',icon:'drink',unit:'ml',label:'喝酒'},
 {name:'槟榔',meter:'剩余嚼劲',primary:'嚼一下',secondary:'吐掉',icon:'bite',unit:'次',label:'咀嚼',choices:[['原味青果','经典卤香'],['薄荷青果','冰凉薄荷'],['老烟果','深色烟熏'],['枸杞夹心','整颗红枸杞'],['海南鲜果','青皮白肉'],['槟氣']]}
];
const key='cyber-trio-v1';
function fresh(){return [
  {sealed:true,flavor:packOrder[0],left:100,ash:0,count:0},
  {sealed:true,flavor:drinkOrder[0],left:500,cap:500,berry:false,ice:false,count:0},
  {sealed:true,flavor:0,left:100,empty:false,count:0,tickets:0}
]}
let items=fresh(),sound=true,active=0,saveFailed=false;
try{
 const saved=JSON.parse(localStorage.getItem(key));
 if(saved&&saved.items?.length===3){
   items=items.map((base,i)=>{
     const prev=saved.items[i];
     if(i===0&&!isCigar(prev)&&!packOrder.includes(prev.flavor))return {...base,count:prev.count??0};
     if(i===1&&!drinkOrder.includes(prev.flavor))return {...base,count:prev.count??0,ice:!!prev.ice,berry:!!prev.berry};
     return {...base,sealed:prev.count===0&&!prev.empty,...prev};
   });
   sound=!!saved.sound;
   if(Number.isFinite(saved.bagWinChance)&&saved.bagWinChance>=0&&saved.bagWinChance<=1)bagWinChance=saved.bagWinChance;
 }
}catch{}
function save(){
 try{localStorage.setItem(key,JSON.stringify({items,sound,bagWinChance}))}
 catch{if(!saveFailed)notice('当前浏览器无法保存，刷新后记录会丢失');saveFailed=true}
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const dialog=$('dialog');
let noticeTimer;
function notice(message){
 clearTimeout(noticeTimer);$('#notice').textContent=message;
 noticeTimer=setTimeout(()=>$('#notice').textContent='',2100);
}
function feedback(i,text,duration=1350){
 const el=panels[i].feedback;
 clearTimeout(panels[i].timer);
 el.style.animationDuration=duration+'ms';
 el.textContent=text;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');
 panels[i].timer=setTimeout(()=>{el.classList.remove('show');el.textContent=''},duration);
}
const mini='<canvas width="16" height="16" class="mini" aria-hidden="true"></canvas>';
const panels=config.map((item,i)=>{
 const el=document.createElement('article');el.dataset.id=i;
 el.innerHTML=`
  <div class="top">
   <h2>${mini}赛博${item.name}</h2>
   <button class="pick" aria-haspopup="dialog" title="选择${item.name}${i===1?'和配料':''}"><span></span>${svg('down',16)}</button>
  </div>
  <button class="scene"><canvas width="144" height="144" aria-hidden="true"></canvas><span class="feedback" role="status"></span></button>
  <div class="readout"><span>${item.meter}</span><b></b></div>
  <div class="meter" aria-hidden="true">${'<i></i>'.repeat(20)}</div>
  <div class="actions"><button class="primary">${svg(item.icon)}<span></span></button><button class="secondary"></button></div>`;
 $('main').append(el);
 const tab=document.createElement('button');tab.innerHTML=mini+item.name;tab.dataset.id=i;
 tab.onclick=()=>select(i);$('nav').append(tab);
 const stat=document.createElement('div');stat.dataset.id=i;stat.className='stat';
 stat.innerHTML=mini+'<span class="label">'+item.label+'</span><b></b>'+item.unit;
 $('.numbers').append(stat);
 [el,tab,stat].forEach(parent=>Art.icon(parent.querySelector('canvas'),i));
 const find=s=>el.querySelector(s);
 find('.pick').onclick=()=>showChoices(i);
 find('.secondary').onclick=()=>secondary(i);
 for(const button of [find('.scene'),find('.primary')])bindHold(button,i);
 return {el,tab,canvas:find('.scene canvas'),pick:find('.pick span'),meter:find('.readout b'),
  bars:[...el.querySelectorAll('.meter i')],primary:find('.primary'),secondary:find('.secondary'),
  scene:find('.scene'),count:stat.querySelector('b'),feedback:find('.feedback'),particles:[],pulse:-1000,openedAt:null};
});
function select(i){
 active=i;stopAll();
 panels.forEach((panel,j)=>{
   panel.tab.setAttribute('aria-pressed',i===j);panel.el.classList.toggle('selected',i===j);
 });
}
function progress(i,now=performance.now()){
 const start=panels[i].openedAt;
 return start===null||reduced.matches?1:Math.min(1,Math.max(0,(now-start)/durations[i]));
}
function update(i){
 const s=items[i],panel=panels[i],item=config[i];
 const gum=i===2&&isGum(s),cocktail=i===1&&mixed(s),cigar=i===0&&isCigar(s);
 panel.el.classList.toggle('gum-mode',gum);
 panel.el.classList.toggle('cigar-mode',cigar);
 panel.pick.textContent=i===0?(cigar?'雪茄':Art.cigarettes[s.flavor].title):
   i===1?Art.drinks[s.flavor].name:item.choices[s.flavor][0];
 panel.el.querySelector('.readout span').textContent=s.sealed?['未开盒','未开瓶','未开袋'][i]:item.meter;
 updateMeter(i,i===0?smokeFrame(performance.now()).left:s.left);
 panel.count.textContent=s.count.toLocaleString('zh-CN');
 const busy=progress(i)<1;
 const opening=cocktail?'调酒中…':['点火中…','倒酒中…','撕袋中…'][i];
 const redeem=i===2&&s.empty&&s.tickets>0;
 const openLabel=gum?'拆一颗':openingLabels[i];
 const redeemLabel=gum?'兑一包':'兑一袋';
 const retry=i===0&&s.strikes>0;
 const action=busy?opening:retry?'再打一下':s.sealed?openLabel:canUse(i,s)?item.primary:redeem?redeemLabel:['换一支','再来一杯','换一颗'][i];
 if(retry&&!busy)panel.el.querySelector('.readout span').textContent='打火机没气了';
 const primaryLabel=panel.primary.querySelector('span');
 if(primaryLabel.textContent!==action)primaryLabel.textContent=action;
 panel.secondary.textContent=['弹烟灰',s.left?'满上':'碰杯',s.empty?'换口味':'吐掉'][i];
 panel.scene.classList.toggle('empty',!!s.empty);
 if(!s.left&&i===0&&!s.ash)panel.secondary.textContent='换口味';
 if(s.sealed||retry)panel.secondary.textContent='换一款';
 panel.el.classList.toggle('opening',busy);
 for(const el of [panel.primary,panel.scene,panel.secondary])el.setAttribute('aria-disabled',String(busy));
 panel.scene.setAttribute('aria-label',action+'，'+(s.sealed?panel.pick.textContent:item.meter+panel.meter.textContent));
 panel.scene.title=canUse(i,s)&&!busy&&!s.sealed&&!retry?'点击或长按'+item.primary:action;
 panel.primary.title=panel.scene.title;
}
function updateSound(){
 const label=sound?'音效开启':'音效关闭';
 const button=$('#sound');button.innerHTML=svg(sound?'sound':'mute')+'<span>'+label+'</span>';
 button.setAttribute('aria-label',label);button.setAttribute('aria-pressed',sound);button.title=label;
}
$('#sound').onclick=()=>{
 sound=!sound;
 if(master)master.gain.value=sound?1:0;
 updateSound();
 if(sound)effect('tap');
 else setMediaPlayback(false);
 save();
};
$('#statsIcon').innerHTML=svg('stats',21);
$('#reset').innerHTML=svg('reset',17)+'重置';
function fullState(){
 const on=!!document.fullscreenElement||document.body.classList.contains('focus');
 const el=$('#full');el.innerHTML=svg(on?'exit':'full',22);el.title=on?'退出全屏':'进入全屏';el.setAttribute('aria-label',el.title);
}
$('#full').onclick=async()=>{
 if(document.fullscreenElement)await document.exitFullscreen();
 else if(document.body.classList.contains('focus'))document.body.classList.remove('focus');
 else try{await document.documentElement.requestFullscreen()}catch{
   document.body.classList.add('focus');notice('浏览器不支持全屏，已切换至专注模式');
 }
 fullState();
};
document.addEventListener('fullscreenchange',fullState);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open){document.body.classList.remove('focus');fullState()}});
const closeButton=$('.dialog-head button');closeButton.innerHTML=svg('close');closeButton.onclick=()=>dialog.close();
const requiresAnswer=()=>['dizzy','cheers','ash'].includes(dialog.dataset.id);
dialog.addEventListener('cancel',e=>{
 if(requiresAnswer())e.preventDefault();
});
dialog.onclick=e=>{
 if(requiresAnswer())return;
 if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
};
function modal(title,content,id=''){
 dialog.style.removeProperty('translate');
 stopAll();dialog.dataset.id=id;$('#dialogTitle').textContent=title;$('#content').innerHTML=content;
 dialog.showModal();
}
function showQuip(id,title,reply){
 modal(title,'<button class="confirm"></button>',id);
 const button=$('.confirm');
 button.textContent=reply;
 const dismiss=()=>dialog.close();
 button.onclick=dismiss;
 if(id!=='dizzy')return;
 let dodged=false;
 function dodge(){
  dodged=true;
  button.textContent='别走';
  const shift=(axis,distance)=>{
   const sign=Math.random()<.5?-1:1;
   return `calc(${sign} * min(${distance}px, (100dv${axis} - 100%) * .4))`;
  };
  dialog.style.translate=shift('w',14+Math.random()*20)+' '+shift('h',52+Math.random()*12);
 }
 button.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  if(dodged){button.onclick=dismiss;return}
  e.preventDefault();
  dodge();
 };
 // Touch capture can still deliver the first click after the button moves.
 button.onclick=e=>{
  if(e.detail===0){
   if(dodged)dismiss();
   else dodge();
  }
 };
}
$('#finn').onclick=()=>showQuip('finn','Finn一天什么也不练，\n那么你练了吗？','练了，刚练完点击');
$('#odds').onclick=()=>{
 const percent=Math.round(bagWinChance*100);
 modal('修改中奖概率',`
  <output for="winRate" id="rateValue">${percent}%</output>
  <input id="winRate" type="range" min="0" max="100" step="1" value="${percent}" aria-label="每袋中奖概率">
  <button class="confirm">就这么定了</button>`,'odds');
 const slider=$('#winRate');
 slider.oninput=()=>{
  bagWinChance=slider.valueAsNumber/100;
  $('#rateValue').value=slider.value+'%';
  save();
 };
 $('.confirm').onclick=()=>dialog.close();
 slider.focus();
};
$('#reset').onclick=()=>{
 modal('重置记录和物品？','<p>三项累计记录将清零，物品和口味也会恢复到初始状态。此操作无法撤销。</p><button class="confirm">确认重置</button>');
 $('.confirm').onclick=()=>{
  items=fresh();panels.forEach((p,i)=>{p.particles=[];p.openedAt=null;p.pulse=-1000;p.feedback.classList.remove('show');p.feedback.textContent='';update(i)});
  save();dialog.close();effect('tap');notice('记录和物品已重置');
 };
};
function gumSurprise(){
 $('#dialogTitle').textContent='槟氣';
 $('#content').innerHTML=`<div class="gum-reveal">
   <canvas width="144" height="144" aria-label="槟氣棕金立袋和一颗深棕色椭圆胶果"></canvas>
   <p>说好的「戒了」，怎么只是换了个包装？</p>
   <button class="confirm">拆一颗</button>
 </div>`;
 Art.gumPreview($('.gum-reveal canvas'));
 effect('bubble');
 $('.confirm').onclick=()=>{
   dialog.close();replaceItem(2,Art.gumFlavor);openItem(2);
 };
 $('.confirm').focus();
}
function drinkPicker(){
 const options=drinkOrder.map(id=>{
   const {name,note}=Art.drinks[id];
   return `<button class="choice" data-drink="${id}"><canvas aria-hidden="true" width="92" height="114"></canvas><span>${name}${note?`<small>${note}</small>`:''}</span></button>`;
 }).join('');
 return `<div class="drinks">${options}</div>
   <p id="pourSize" aria-live="polite"></p><div class="addons"><button></button><button></button></div>`;
}
function showChoices(i){
 const s=items[i];let choice=s.flavor,ice=s.ice,berry=s.berry;
 const rows=i===0?`<div class="packs">${packOrder.map(id=>{
   const {title,note}=Art.cigarettes[id];
   return `<button class="choice" data-pack="${id}"><canvas aria-hidden="true" width="92" height="114"></canvas><span>${title}${note?`<small>${note}</small>`:''}</span></button>`;
 }).join('')}</div><p class="quip" aria-live="polite"></p>
 <button id="stronger"><svg viewBox="0 0 16 18" width="18" aria-hidden="true" shape-rendering="crispEdges">
 <path fill="#ee5d34" d="M6 0h2v2h2v2h2v4h2V6h1v8h-2v2h-2v1H5v-1H3v-2H1V8h2V6h1v3h1V5h2V2H6z"/>
 <path fill="#ffcf58" d="M8 6h1v3h2v2h1v4h-2v2H6v-2H4v-4h2v1h1V9h1z"/>
 <path fill="#fff6bb" d="M8 12h1v2h1v3H7v-3h1z"/></svg>不够劲</button>`:i===1?drinkPicker():config[i].choices.map(([name,note],k)=>
   k===Art.gumFlavor?`<button id="quit" aria-label="戒了" class="choice"><span>${svg('check',19)}戒了</span><small>说真的。</small></button>`:
   `<button class="choice"><span><canvas aria-hidden="true" width="92" height="114"></canvas>${name}</span><small>${note}</small></button>`).join('');
 modal(['选择香烟','选择酒水','选择槟榔'][i],rows+'<button class="confirm">确定</button>',i);
 const choices=[...dialog.querySelectorAll('.choice')].map((el,k)=>({
   el,id:Number(el.dataset.pack??el.dataset.drink??k)
 }));
 const addons=[...dialog.querySelectorAll('.addons button')];
 function mark(){
  if(i===1){
   const drink=Art.drinks[choice];
   $('#pourSize').textContent=drink.name+' · '+drink.cap+' ml';
   $('.confirm').textContent=drink.cocktail&&choice!==s.flavor?'调一杯':'确定';
  }
  if(i===0)dialog.querySelector('.quip').textContent=Art.cigarettes[choice]?.quip||'';
  choices.forEach(({el,id})=>el.setAttribute('aria-pressed',choice===id));
  addons.forEach((el,k)=>{const checked=k?berry:ice;el.setAttribute('aria-pressed',checked);el.innerHTML=svg(checked?'check':'plus',16)+(k?'枸杞':'冰块')});
 }
 if(i===0)$('#stronger').onclick=()=>{
   dialog.close();
   replaceItem(0,Art.cigarFlavor);
   openItem(0);
 };
 choices.forEach(({el,id})=>{
   if(el.id==='quit'){el.onclick=gumSurprise;return}
   Art.thumbnail(el.querySelector('canvas'),i,id);
   el.onclick=()=>{choice=id;mark()};
 });
 addons.forEach((el,k)=>el.onclick=()=>{if(k)berry=!berry;else ice=!ice;mark()});
 mark();
 if(i!==2)dialog.querySelector('.choice[aria-pressed=true]')?.scrollIntoView({block:'nearest'});
 $('.confirm').onclick=()=>{
  const changed=choice!==s.flavor;
  if(i===1){s.ice=ice;s.berry=berry}
  if(changed)replaceItem(i,choice);
  else effect('tap');
  update(i);save();dialog.close();
  if(i===1&&!changed&&!s.left&&(berry||ice))feedback(i,'满上后加入配料');
 };
}
function replaceItem(i,flavor){
 const s=items[i],p=panels[i];
 Object.assign(s,{flavor,sealed:true});
 if(i===1)s.cap=Art.drinks[flavor].cap;
 refill(i,true);p.openedAt=null;p.pulse=-1000;p.particles=[];
 clearTimeout(p.timer);p.feedback.classList.remove('show');p.feedback.textContent='';
 if(i===1&&mixed(s))openItem(i);
 else effect('tap');
}
function openItem(i){
 const s=items[i],p=panels[i];
 const retry=i===0&&s.strikes>0;
 s.sealed=false;p.openedAt=reduced.matches||(i===0&&isCigar(s))?null:performance.now();
 if(retry){
  s.strikes--;
  // Resume at the flint strike, after the pack has slid away.
  if(p.openedAt!==null)p.openedAt-=durations[0]*.69;
 }else if(i===0&&!isCigar(s)&&Math.random()<.2){
  s.strikes=Math.random()<.5?2:3;
 }
 if(i===2){
  p.won=Math.random()<bagWinChance;
  if(p.won)s.tickets++;
  if(p.openedAt===null)revealPrize();
 }
 effect(retry?'relight':i===1&&mixed(s)?'mix':['ignite','uncap','rip'][i]);
 update(i);save();
}
function revealPrize(){
 if(!panels[2].won)return;
 panels[2].won=false;
 burst(2,['#ffd15c','#fff5bb','#ff9248'],72,68,30);
 feedback(2,isGum(items[2])?'中奖了！再来一包':'中奖了！再来一袋',2600);
}
// Web Audio generates short noise bursts, clinks and bubbles without audio files.
let ctx,noise,master,inhale;
function endInhale(){
 if(!inhale)return;
 const now=ctx.currentTime;
 inhale.gain.gain.setTargetAtTime(0,now,.008);
 inhale.source.stop(now+.04);
 inhale=null;
}
const appleMobile=/iPhone|iPad|iPod/.test(navigator.userAgent)||
 (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function setMediaPlayback(enabled){
 if(!appleMobile)return;
 try{
  const session=navigator.audioSession;
  const mode=enabled?'playback':'auto';
  if(session&&session.type!==mode)session.type=mode;
 }catch{}
}
function effect(type){
 if(!sound)return;
 setMediaPlayback(true);
 try{
  if(!ctx){
   ctx=new (window.AudioContext||window.webkitAudioContext)();
   master=ctx.createGain();master.connect(ctx.destination);
   noise=ctx.createBuffer(1,ctx.sampleRate*.6,ctx.sampleRate);
   const data=noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  }
  if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});
  function play(delay,hz,end,duration,volume,hiss=false){
   const start=ctx.currentTime+delay,env=ctx.createGain();
   const src=hiss?ctx.createBufferSource():ctx.createOscillator();
   let freq;
   if(hiss){
    src.buffer=noise;const filter=ctx.createBiquadFilter();filter.type='bandpass';filter.Q.value=1.1;
    src.connect(filter);filter.connect(env);freq=filter.frequency;
   }else{src.connect(env);freq=src.frequency}
   freq.setValueAtTime(hz,start);freq.exponentialRampToValueAtTime(end,start+duration);
   env.gain.setValueAtTime(.0001,start);env.gain.exponentialRampToValueAtTime(volume,start+duration*.14);
   env.gain.exponentialRampToValueAtTime(.0001,start+duration);
   env.connect(master);src.start(start);src.stop(start+duration);
  }
  if(type==='mix'){
    for(let k=0;k<6;k++){
      play(k*.078,3400,720,.1,.13,true);play(k*.078,1300+Math.random()*600,1020,.062,.026);
    }
    play(.69,1170,420,.56,.105,true);
    for(let k=0;k<8;k++)play(.73+k*.06,240+k*27,540+k*30,.1,.033);
  }else if(type==='bubble'){
    play(0,320,910,.12,.072);play(.09,700,330,.095,.05);
  }else if(type==='ignite'||type==='relight'){
    // Cardboard lid, paper sliding out, flint wheel and short flame.
    const delay=type==='ignite'?.85:0;
    if(delay){
     play(0,610,130,.13,.17,true);play(.07,1300,3400,.18,.065,true);
     play(.32,4200,1300,.37,.055,true);
    }
    play(delay,7800,1200,.06,.22,true);play(delay+.04,1950,900,.042,.083);
    if(items[0].strikes)return;
    play(delay+.06,530,2400,.31,.14,true);
    for(let n=0;n<6;n++)play(delay+.12+Math.random()*.21,5100,1300,.028,.05,true);
  }else if(type==='uncap'){
    const fizzy=beers.includes(items[1].flavor);
    play(.04,1100,220,.085,.09,true);play(.11,610,135,.12,.12);
    if(fizzy){play(.13,6500,2300,.56,.13,true);play(.39,2600,2500,.18,.022)}
    play(.57,1050,420,.55,.11,true);play(.93,920,480,.32,.075,true);
    for(let k=0;k<10;k++){
      const f=175+k*21+Math.random()*80;
      play(.59+k*.059,f,f*1.9,.11,.043);
    }
  }else if(type==='rip'){
    play(0,1250,2100,.085,.045,true);
    play(.07,2350,950,.32,.085,true);
    for(const delay of [.075,.112,.14,.163,.205,.26]){
      play(delay,2100+Math.random()*950,1350,.045,.04+Math.random()*.025,true);
    }
    play(.32,1700,780,.13,.035,true);
    play(.53,580,220,.09,.055,true);
  }else if(type==='ash'){
    play(0,1200,420,.065,.12,true);play(.085,800,210,.08,.1,true);
  }else if(type===0){
    if(inhale)return;
    const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
    source.buffer=noise;source.loop=true;
    filter.type='bandpass';filter.frequency.value=2200;filter.Q.value=1.1;
    gain.gain.value=0;gain.gain.setTargetAtTime(.04,ctx.currentTime,.008);
    source.connect(filter);filter.connect(gain);gain.connect(master);
    source.start();inhale={source,gain};
  }
  else if(type===1){
    const pitch=145+Math.random()*25;
    play(0,pitch,pitch*2.3,.17,.1);
    play(.065,pitch*1.6,pitch*.85,.12,.055);
    play(.21,pitch*.9,pitch*2,.18,.09);
    play(.28,pitch*1.45,pitch*.8,.13,.05);
  }else if(type==='fill'){
    for(let n=0;n<7;n++){const f=190+Math.random()*260;play(n*.073,f,f*1.95,.14,.052)}
    play(0,750,400,.4,.07,true);
  }else if(type===2&&isGum(items[2])){play(0,270,670,.09,.05);play(.09,660,160,.12,.035)}
  else if(type===2){
    const bite=items[2].left/100;
    const start=ctx.currentTime,level=.52+.48*bite;
    const source=ctx.createBufferSource(),body=ctx.createBiquadFilter();
    const soften=ctx.createBiquadFilter(),pressure=ctx.createGain();
    source.buffer=noise;
    body.type='bandpass';body.frequency.value=520+310*bite+Math.random()*100;
    body.Q.value=.75;
    soften.type='lowpass';soften.frequency.value=1100+1050*bite;
    source.connect(body);body.connect(soften);soften.connect(pressure);pressure.connect(master);
    const crush=.055+Math.random()*.025;
    const envelope=pressure.gain;
    envelope.setValueAtTime(0,start);
    for(const [offset,volume] of [[.012,.075],[.031,.022],[crush,.16],[crush+.013,.07],
      [crush+.023,.095],[crush+.065,.025],[crush+.12,0]]){
      envelope.linearRampToValueAtTime(volume*level,start+offset);
    }
    source.start(start,Math.random()*.38,.21);
  }else if(type==='clink'){play(0,1690,1670,.46,.042);play(0,3440,3450,.23,.02)}
  else play(0,575,180,.1,.05);
 }catch{/* Visual interaction also works on browsers without Web Audio. */}
}
function burst(i,colors,x,y,n=14){
 if(reduced.matches)return;
 for(let j=0;j<n;j++){
  const vx=(Math.random()-.5)*73;
  panels[i].particles.push({x,y,vx,vy:-Math.random()*51-8,life:.55+Math.random()*.4,size:Math.random()>.5?1:2,color:colors[j%colors.length]});
 }
}
function refill(i,silent=false){
 const s=items[i];
 if(i===1)panels[i].pulse=-1000;
 s.left=s.cap||100;
 if(i===0){s.ash=0;s.strikes=0}
 if(i===2)s.empty=false;
 if(silent)return;
 effect(i===1?'fill':'tap');feedback(i,['已换一支','已满上','已换一颗'][i]);
}
// Leave the diagonal cigar clear and avoid reusing recent positions.
const costSpots=[[18,49],[24,31],[46,23],[81,55],[76,75],[55,81]];
const recentSpots=[];
function floatCost(){
 const scene=panels[0].scene;
 const label=document.createElement('span');
 label.className='puff-cost';
 const available=costSpots.filter(spot=>!recentSpots.includes(spot));
 const spot=available[Math.floor(Math.random()*available.length)];
 recentSpots.push(spot);
 if(recentSpots.length>3)recentSpots.shift();
 label.style.left=`clamp(2em, ${spot[0]+Math.random()*8-4}%, 100% - 2em)`;
 label.style.top=`clamp(2.5em, ${spot[1]+Math.random()*6-3}%, 100% - 1.35em)`;
 label.textContent='-10元';
 label.setAttribute('aria-hidden','true');
 scene.append(label);
 setTimeout(()=>label.remove(),950);
}
const puffDuration=470;
const burnPerPuff=5;
const ashDropPuffs=15;
function updateMeter(i,left){
 const panel=panels[i],value=Math.ceil(left)+(i===1?' ml':'%');
 if(i===0){
  const units=left/5;
  const index=Math.ceil(units)-1;
  if(panel.partial!==index){
   panel.bars[panel.partial]?.style.removeProperty('background');
   panel.partial=index;
  }
  if(index>=0){
   const fill=(units-index)*100;
   panel.bars[index].style.background=fill===100?'':'linear-gradient(to right,var(--accent) '+fill+'%,#383847 '+fill+'%)';
  }
  if(panel.meter.textContent===value)return;
 }
 panel.meter.textContent=value;
 const lit=Math.ceil(left/(items[i].cap||100)*20);
 panel.bars.forEach((bar,k)=>bar.classList.toggle('lit',k<lit));
}
function smokeFrame(now){
 const item=items[0],panel=panels[0];
 if(item.sealed||!panel.burn||now>=panel.pulse+puffDuration)return item;
 const pending=panel.burn*(1-Math.max(0,now-panel.pulse)/puffDuration);
 return {...item,left:item.left+pending,ash:Math.max(0,item.ash-pending)};
}
function action(i,now=performance.now()){
 const s=items[i];
 if(progress(i)<1)return false;
 if(i===0&&!s.sealed&&now<panels[0].pulse+puffDuration)return s.left>0;
 if(s.sealed||(i===0&&s.strikes)){openItem(i);return false}
 if(i===2&&s.empty&&s.tickets>0){
  s.tickets--;
  refill(i,true);
  s.sealed=true;
  panels[i].pulse=-1000;
  effect('tap');feedback(i,isGum(s)?'已兑换一包':'已兑换一袋');
  update(i);save();return false;
 }
 if(!canUse(i,s)){refill(i,true);openItem(i);return false}
 if(i===1&&s.left===s.cap){
  modal('为什么不碰杯','<button class="confirm">没有碰杯的按钮！！</button>','cheers');
  const answer=$('.confirm');
  answer.onclick=()=>{
   dialog.close();
   consume(1,performance.now());
  };
  answer.focus();
  return false;
 }
 return consume(i,now);
}
function dropAsh(s){
 const h=(s.left+s.ash)*.53;
 const tip=isCigar(s)?Art.cigarTip(s):[67+.235*h,90-h];
 burst(0,['#b1a6bc','#6d627c','#ff8645'],...tip,Math.min(40,10+s.ash));
 s.ash=0;
 effect('ash');
}
function consume(i,now){
 const s=items[i];
 effect(i);
 panels[i].pulse=now;
 if(i===0){
  const delta=Math.min(burnPerPuff,s.left);s.left-=delta;s.ash+=delta;s.count++;
  panels[i].burn=delta;
  if(isCigar(s))floatCost();
  if(s.ash>=ashDropPuffs*burnPerPuff){
   dropAsh(s);
   setTimeout(()=>{
    if(panels[0].pulse===now&&!dialog.open&&panels[0].canvas.clientWidth){
     showQuip('ash','烟灰掉裤子上了','烫烫烫');
    }
   },reduced.matches?0:390);
  }else if(isCigar(s)&&Math.random()<.2){
   showQuip('dizzy','晕晕','扶我一下，地在转');
  }
  if(!s.left)feedback(i,'这一支抽完了');
 }else if(i===1){
  const delta=Math.min(s.cap/10,s.left);s.left-=delta;s.count+=delta;
  const drink=Art.drinks[s.flavor];
  const liquidY=drink.cocktail?drink.bottom-6-(drink.bottom-drink.rim-13)*s.left/s.cap:
    106-(beers.includes(s.flavor)?60:51)*s.left/s.cap;
  burst(i,drink.colors||drink.hues,68,liquidY,5);
  if(!s.left)feedback(i,'这一杯喝完了');
 }else{
  const hadFlavor=s.left>0;
  s.left=Math.max(0,s.left-5);s.count++;
  if(!isGum(s))burst(2,['#faa541','#ab5523','#ffdb8b','#6ab659'],67,75);
  if(hadFlavor&&!s.left)feedback(i,isGum(s)?'没味了，还能嚼':'没嚼劲了，还能嚼');
 }
 update(i);save();return canUse(i,s);
}
function secondary(i){
 stopHold(i);
 const s=items[i];
 if(progress(i)<1)return;
 if(s.sealed||(i===0&&s.strikes)){
  const order=i===0?packOrder:drinkOrder;
  const next=i===2?(s.flavor+1)%config[i].choices.length:order[(order.indexOf(s.flavor)+1)%order.length];
  if(i===2&&next===Art.gumFlavor){modal("槟氣","",2);gumSurprise();return}
  replaceItem(i,next);
  if(i===0&&Art.cigarettes[next].quip)feedback(i,Art.cigarettes[next].quip,2400);
 }else if(i===0&&s.ash){
  dropAsh(s);
 }else if(i===0&&!s.left){showChoices(i);return}
 else if(i===0)feedback(i,'还没有烟灰');
 else if(i===1){
  if(!s.left||s.left===s.cap){effect('clink');feedback(i,s.left?'已经满了':'碰杯！')}
  else refill(i);
 }else if(!s.empty){
   s.left=0;s.empty=true;effect('tap');burst(2,isGum(s)?['#a85322','#f8bb79','#653019']:['#ffc069','#a75223','#783728'],71,80,18);
   feedback(i,'已吐掉');
 }else{showChoices(i);return}
 update(i);save();
}
// Each column owns a timer so multiple touches can run independently.
const holds=new Map();
function stopHold(i){
 const h=holds.get(i);if(!h)return;
 clearInterval(h.timer);holds.delete(i);panels[i].primary.classList.remove('pressed');
}
function stopAll(){for(const i of holds.keys())stopHold(i)}
function bindHold(el,i){
 el.addEventListener('contextmenu',e=>e.preventDefault());
 el.addEventListener('pointerdown',e=>{
  if(e.button!==0||holds.has(i))return;
  el.setPointerCapture(e.pointerId);
  if(!action(i)||dialog.open)return;
  panels[i].primary.classList.add('pressed');
  const timer=i===0?null:setInterval(()=>{if(!action(i))stopHold(i)},i===1?450:235);
  holds.set(i,{timer,pointer:e.pointerId});
 });
 el.addEventListener('pointermove',e=>{
  if(holds.get(i)?.pointer!==e.pointerId)return;
  const r=el.getBoundingClientRect();
  if(e.clientX<r.left-12||e.clientX>r.right+12||e.clientY<r.top-12||e.clientY>r.bottom+12)stopHold(i);
 });
 for(const type of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(type,e=>{
  if(holds.get(i)?.pointer===e.pointerId)stopHold(i);
 });
 el.onclick=e=>{if(e.detail===0)action(i)};
}
window.addEventListener('blur',stopAll);
document.addEventListener('visibilitychange',()=>{
 stopAll();endInhale();
 if(document.hidden)setMediaPlayback(false);
});
window.addEventListener('pagehide',()=>setMediaPlayback(false));
window.addEventListener('resize',stopAll);
let last=-1000;
function animate(now){
 requestAnimationFrame(animate);
 while(holds.has(0)&&now>=panels[0].pulse+puffDuration){
  const next=panels[0].pulse+puffDuration;
  if(!action(0,next))stopHold(0);
 }
 const burning=now<panels[0].pulse+puffDuration&&!items[0].sealed;
 if(!burning)endInhale();
 const dt=Math.min(.08,(now-last)/1000);
 if(!burning&&now-last<(reduced.matches?90:40))return;
 last=now;
 panels.forEach((panel,i)=>{
  const stage=progress(i,now);
  if(stage===1&&panel.openedAt!==null){
   panel.openedAt=null;
   if(i===2)revealPrize();
   update(i);
  }
  if(!panel.canvas.clientWidth)return;
  for(const a of panel.particles){a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=185*dt;a.life-=dt}
  panel.particles=panel.particles.filter(a=>a.life>0);
  const decay=[puffDuration,430,215][i];
  const pulse=reduced.matches?0:i===0?Number(burning):Math.min(1,Math.max(0,1-(now-panel.pulse)/decay));
  const frame=i===0?smokeFrame(now):items[i];
  if(i===0)updateMeter(i,frame.left);
  Art.draw(panel.canvas,i,frame,reduced.matches?0:now/1000,pulse,panel.particles,stage);
 });
}
select(active);panels.forEach((p,i)=>update(i));updateSound();fullState();
requestAnimationFrame(animate);
