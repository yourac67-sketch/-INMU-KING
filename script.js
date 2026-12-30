const runtimeStyle=document.createElement('style');runtimeStyle.textContent="html,body{margin:0;height:100%;overflow:hidden;background:#000;color:#fff;font-family:\"Hiragino Kaku Gothic ProN\",\"Yu Gothic\",Meiryo,sans-serif}\nvideo,canvas,.layer{position:fixed;inset:0;width:100%;height:100%}\nvideo{object-fit:contain;visibility:hidden}canvas{pointer-events:none}\n.layer{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vh;text-align:center}\n#wait{background:#070b1f}\n#clock{font-size:14vw;font-variant-numeric:tabular-nums;line-height:1}\nbutton{font:inherit;font-size:18px;padding:.7em 1.6em;margin:4px;border:1px solid #e8c56a;border-radius:6px;background:none;color:#f7dc93;cursor:pointer}\n#go{background:#e8c56a;color:#070b1f;font-weight:bold;font-size:24px}button:disabled{opacity:.4}\n#hny{pointer-events:none;display:none;font-family:\"Hiragino Mincho ProN\",\"Yu Mincho\",serif;font-weight:900}\n#hny div{background:linear-gradient(#fffbe6,#ffd45c 45%,#b8801c 60%,#ffeaa0);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 1vw #000) drop-shadow(0 0 2vw #ffb300)}\n#year{font-size:24vw;line-height:1}#msg{font-size:6vw;white-space:nowrap}\n#hny.on{display:flex;animation:boom 1s cubic-bezier(.2,1.6,.4,1) both}\n#hny.small{justify-content:flex-end;padding-bottom:3vh;box-sizing:border-box}\n#hny.small #year{font-size:8vw}#hny.small #msg{font-size:3.5vw}\n#flash{background:#fff;opacity:0;pointer-events:none}#flash.on{animation:fl 1.2s ease-out}\n@keyframes boom{from{transform:scale(4);opacity:0}to{transform:none;opacity:1}}\n@keyframes fl{from{opacity:1}to{opacity:0}}\n#time{position:fixed;top:2vh;right:2vw;display:none;padding:.15em .5em;border-radius:8px;background:#000a;font-size:clamp(22px,3.6vw,64px);font-variant-numeric:tabular-nums;font-weight:bold;text-align:right;line-height:1.2}\n#left{display:block;font-size:.5em;color:#ffd45c}\n#count{pointer-events:none;display:none;font-size:42vh;font-weight:900;color:#fff;text-shadow:0 0 3vh #ffb300,0 0 8vh #ff6a00,0 0 2vh #000}\n#count.tick{display:flex;animation:tick .9s ease-out both}\n#beams{display:none;pointer-events:none;overflow:hidden;mix-blend-mode:screen;transition:opacity 3s}\n#beams.on{display:block}\n#beams i{position:absolute;bottom:-5vh;width:16vw;height:125vh;margin-left:-8vw;transform-origin:50% 100%;background:linear-gradient(to top,var(--k),transparent);clip-path:polygon(48% 100%,52% 100%,100% 0,0 0);opacity:.55;animation:sway 2.4s ease-in-out infinite alternate}\n#frame{display:none;pointer-events:none;box-shadow:inset 0 0 6vh #ffc83d,inset 0 0 16vh #ff8a00}\n#frame.on{display:block;animation:glow .8s ease-in-out infinite alternate}\n#hny.on #year{animation:pulse .9s 1s ease-in-out infinite alternate}\n@keyframes tick{from{transform:scale(1.7);opacity:0}25%{opacity:1}to{transform:scale(.9);opacity:.85}}\n@keyframes sway{from{transform:rotate(-38deg)}to{transform:rotate(38deg)}}\n@keyframes glow{from{opacity:.3}to{opacity:.9}}\n@keyframes pulse{to{transform:scale(1.08)}}\n@media(prefers-reduced-motion:reduce){#hny.on,#hny.on #year,#flash.on,#count.tick,#frame.on,#beams i{animation:none}}\nsummary{cursor:pointer;opacity:.6;margin-top:2vh}body.live{cursor:none}\n#clock{font-size:5vw;opacity:.8}#big{font-size:14vw;line-height:1;font-weight:900;color:#ffd45c;font-variant-numeric:tabular-nums}\n#left{font-size:1em}\n#end{display:none;overflow:hidden;background:linear-gradient(#060a24,#3a1650 45%,#c23b3b 75%,#ffb347);font-family:\"Hiragino Mincho ProN\",\"Yu Mincho\",serif;font-weight:900}\n#end.on{display:flex;animation:fadein 2.5s both}\n#end::before{content:\"\";position:absolute;left:50%;top:100%;width:260vmax;height:260vmax;margin:-130vmax;background:repeating-conic-gradient(#ffe38a55 0 6deg,transparent 6deg 15deg);animation:spin 60s linear infinite}\n#end::after{content:\"\";position:absolute;left:50%;bottom:-22vmin;width:52vmin;height:52vmin;margin-left:-26vmin;border-radius:50%;background:radial-gradient(#fff 20%,#ffe066 45%,#ff5a1f);box-shadow:0 0 12vmin #ffb300;animation:rise 9s ease-out both}\n#end div{position:relative;z-index:1;text-shadow:0 0 2vh #000,0 0 4vh #ffb300}\n#ey{font-size:min(17vw,30vh);line-height:1;color:#ffe9a8}#eg{font-size:5.6vw;white-space:nowrap}#eto{font-size:3.6vw}\n@keyframes fadein{from{opacity:0}to{opacity:1}}\n@keyframes spin{to{transform:rotate(360deg)}}\n@keyframes rise{from{transform:translateY(30vmin)}to{transform:none}}\n@media(prefers-reduced-motion:reduce){#end.on,#end::before,#end::after{animation:none}}\n";document.head.appendChild(runtimeStyle);document.body.innerHTML="<video id=\"v\" playsinline preload=\"auto\"></video>\n<div id=\"wait\" class=\"layer\"><div>0:00まで</div><div id=\"big\">--:--:--</div><div id=\"clock\">--:--:--</div><div id=\"status\">動画を読み込んでいます…</div>\n<div id=\"btns\"><button id=\"go\" disabled>本番待機を始める</button><details><summary>動作テスト（本番では押さない）</summary><button id=\"t1\" disabled>テスト：再生開始の3秒前から</button><button id=\"t2\" disabled>テスト：0時の15秒前から</button><button id=\"t3\" disabled>テスト：動画終了の10秒前から</button></details></div></div>\n<div id=\"end\" class=\"layer\"><div id=\"ey\"></div><div id=\"eg\">あけましておめでとうございます</div><div id=\"eto\"></div></div>\n<div id=\"beams\" class=\"layer\"><i style=\"left:8%;--k:#ffd45c\"></i><i style=\"left:30%;--k:#ff4d8d;animation-delay:-1.3s\"></i><i style=\"left:70%;--k:#4dd2ff;animation-delay:-.6s\"></i><i style=\"left:92%;--k:#ffd45c;animation-delay:-1.9s\"></i></div>\n<div id=\"frame\" class=\"layer\"></div><canvas id=\"c\"></canvas><div id=\"flash\" class=\"layer\"></div>\n<div id=\"hny\" class=\"layer\"><div id=\"year\"></div><div id=\"msg\">あけましておめでとうございます</div></div>\n<div id=\"count\" class=\"layer\"></div><div id=\"time\"><span id=\"now\"></span><span id=\"left\"></span></div>";
const $=id=>document.getElementById(id),v=$('v'),c=$('c'),g=c.getContext('2d');
v.src='video.mp4';v.preload='auto';v.load();
let resumePending=false,videoReady=false;
v.addEventListener('canplay',()=>{videoReady=true;resumePending=false});
v.addEventListener('playing',()=>{resumePending=false});
v.addEventListener('waiting',()=>{videoReady=false});
v.addEventListener('stalled',()=>{videoReady=false});
v.addEventListener('error',()=>{$('status').textContent='動画の読み込みに失敗しました。通信状態を確認して再読み込みしてください'});
function resumeVideo(){if(!armed||resumePending||v.ended)return;resumePending=true;v.play().then(()=>{resumePending=false}).catch(()=>{resumePending=false;$('status').textContent='再生を再開できません。画面をタップしてください'});}
v.onerror=()=>$('status').textContent='video.mp4が見つかりません。index.htmlと同じ場所に置いてください';
v.onloadedmetadata=()=>{for(const i of['go','t1','t2','t3'])$(i).disabled=false;$('status').textContent='ボタンを押すと全画面になり、12/31 23:56:49に自動再生します'};
const LEAD=191000;let offset=0,armed=false,fired=0,midnight,parts=[],timers=[];
const now=()=>Date.now()+offset;
function setTarget(){const d=new Date(),y=d.getFullYear();midnight=+new Date(d-new Date(y,0,1)<52000?y:y+1,0,1)}
setTarget();
function arm(test){
  setTarget();offset=test===undefined?0:midnight-test-Date.now();armed=true;
  v.volume=0;v.play().then(()=>{if(now()<midnight-LEAD){v.pause();v.currentTime=0}v.volume=1}).catch(()=>v.volume=1);
  document.documentElement.requestFullscreen?.().catch(()=>{});
  wake();
  $('btns').style.display='none';
}
$('go').onclick=()=>arm();$('t1').onclick=()=>arm(LEAD+3000);$('t2').onclick=()=>arm(15000);$('t3').onclick=()=>arm(-(v.duration*1000-LEAD-10000));
function wake(){navigator.wakeLock?.request('screen').catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(armed&&!document.hidden)wake()});
function full(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})}
document.addEventListener('dblclick',()=>{if(armed)full()});
document.addEventListener('keydown',e=>{if(armed&&e.key.toLowerCase()==='f')full()});
addEventListener('beforeunload',e=>{if(armed&&now()<midnight){e.preventDefault();e.returnValue=''}});
const p2=n=>String(n).padStart(2,'0');
setInterval(()=>{
  const t=now(),d=new Date(t);$('clock').textContent=p2(d.getHours())+':'+p2(d.getMinutes())+':'+p2(d.getSeconds());
  $('now').textContent=$('clock').textContent;
  const ms=Math.max(0,Math.ceil((midnight-t)/1000));
  $('big').textContent=p2(Math.floor(ms/3600))+':'+p2(Math.floor(ms/60)%60)+':'+p2(ms%60);
  if(!armed)return;
  const el=(t-(midnight-LEAD))/1000;
  if(el<0){const s=Math.ceil(-el);$('status').textContent='再生開始まで '+Math.floor(s/3600)+'時間'+p2(Math.floor(s/60)%60)+'分'+p2(s%60)+'秒';return}
  $('wait').style.display='none';v.style.visibility='visible';$('time').style.display='block';document.body.classList.add('live');
  const rest=Math.ceil((midnight-t)/1000);
  $('left').textContent=rest>0?'0:00まで '+Math.floor(rest/60)+':'+p2(rest%60):'';
  const n=rest>0&&rest<=10?rest:'',k=$('count');
  if(k.textContent!==String(n)){k.textContent=n;k.classList.remove('tick');if(n){void k.offsetWidth;k.classList.add('tick')}}
  if(el<v.duration-.2){
    if(!v.seeking&&videoReady&&Math.abs(v.currentTime-el)>1.5){
      v.currentTime=Math.max(0,Math.min(v.duration-.1,el));
    }
    if(v.paused&&videoReady)resumeVideo();
  }
  if(!fired&&t>=midnight)celebrate();
  if(!ended&&el>=v.duration-.2)ending();
},50);
document.addEventListener('click',()=>{if(armed&&v.paused&&now()>=midnight-LEAD&&!v.ended)resumeVideo()});
const R=(a,z)=>a+Math.random()*(z-a);
let rockets=[];
function spark(x,y,a,s,h,l){parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l,col:`hsl(${h},100%,68%)`,r:c.width/640,gr:.05})}
function burst(x,y){
  if(parts.length>2600)return;
  const h=R(0,360),S=c.width/150,type=Math.random();
  for(let i=0;i<130;i++)spark(x,y,R(0,7),R(.2,1)*S,h+R(-20,20),R(50,100));
  if(type<.6)for(let i=0;i<60;i++)spark(x,y,i/60*6.283,S*1.25,h+180,60);
  if(type<.25)for(let i=0;i<80;i++)spark(x,y,R(0,7),R(.1,.6)*S,45,R(90,140));
}
function rocket(){
  const g0=.18,top=R(.08,.5)*c.height;
  rockets.push({x:R(.06,.94)*c.width,y:c.height,vy:-Math.sqrt(2*g0*(c.height-top)),g:g0});
}
function paper(x,y,vx,vy,gr,drag){parts.push({x,y,vx,vy,l:400,col:['#ffd45c','#fff1b8','#d99a1e','#ff4d6d','#4dd2ff','#fff'][Math.random()*6|0],r:c.width/260,gr,drag,f:R(0,7)})}
function confetti(n){for(let i=0;i<n;i++)paper(R(0,c.width),R(-c.height*.5,0),R(-1,1),R(2,5),.01,1)}
function cannon(n){const W=c.width,H=c.height;for(let i=0;i<n;i++)for(const d of[1,-1])paper(d>0?0:W,H,d*R(.004,.022)*W,-R(.012,.038)*H,.22,.982)}
let ended=0;
function flash(){const f=$('flash');f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}
function shot(){burst(R(.08,.92)*c.width,R(.08,.6)*c.height)}
function ending(){
  ended=1;const y=new Date(midnight).getFullYear();
  $('ey').textContent=y;$('eg').textContent='あけましておめでとうございます';
  $('eto').textContent='今年もよろしくお願いします（'+'子丑寅卯辰巳午未申酉戌亥'[(y-4)%12]+'年）';
  flash();$('end').classList.add('on');$('hny').style.display='none';
  $('beams').style.opacity=.5;$('frame').classList.add('on');
  cannon(180);for(let i=0;i<18;i++)setTimeout(shot,i*130);
  setTimeout(()=>cannon(140),2500);
}
function celebrate(){
  fired=1;$('year').textContent=new Date(midnight).getFullYear();
  flash();for(const i of['hny','beams','frame'])$(i).classList.add('on');
  for(let i=0;i<12;i++)setTimeout(shot,i*110);
  confetti(350);cannon(160);
  for(const ms of[1500,3200,5000])setTimeout(()=>cannon(110),ms);
  setInterval(()=>{rocket();if(Math.random()<.6)rocket()},420);setInterval(()=>confetti(25),600);
  setTimeout(()=>{flash();for(let i=0;i<10;i++)setTimeout(shot,i*90);cannon(160)},6000);
  setTimeout(()=>$('hny').classList.add('small'),7000);
  setTimeout(()=>{if(ended)return;$('beams').style.opacity=0;$('frame').classList.remove('on')},20000);
}
function size(){c.width=innerWidth;c.height=innerHeight}size();onresize=size;
let last=0;
(function draw(ts=0){
  requestAnimationFrame(draw);const k=Math.min((ts-last)/16.7||1,3);last=ts;
  g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,c.width,c.height);
  rockets=rockets.filter(q=>{
    q.vy+=q.g*k;q.y+=q.vy*k;
    if(q.vy>=-1){burst(q.x,q.y);return false}
    g.strokeStyle='#ffe7a0';g.lineWidth=c.width/450;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(q.x,q.y-q.vy*4);g.stroke();return true;
  });
  parts=parts.filter(p=>(p.l-=k)>0&&p.y<c.height+20);
  for(const p of parts){
    p.vy+=p.gr*k;const d=p.f===undefined?.972:p.drag;p.vx*=d;p.vy*=d;
    p.x+=p.vx*k;p.y+=p.vy*k;g.globalAlpha=Math.min(1,p.l/30);
    if(p.f===undefined){g.globalCompositeOperation='lighter';g.strokeStyle=p.col;g.lineWidth=p.r*1.6;g.lineCap='round';g.beginPath();g.moveTo(p.x-p.vx*3,p.y-p.vy*3);g.lineTo(p.x,p.y);g.stroke()}
    else{g.globalCompositeOperation='source-over';p.f+=.12*k;g.fillStyle=p.col;g.fillRect(p.x,p.y,p.r*2,p.r*1.3*Math.abs(Math.sin(p.f))+1)}
  }
})();
