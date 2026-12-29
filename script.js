const $=id=>document.getElementById(id),v=$('v'),c=$('c'),g=c.getContext('2d');
fetch('video.mp4').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(x=>v.src=URL.createObjectURL(x)).catch(()=>v.src='video.mp4');
v.onerror=()=>$('status').textContent='video.mp4が見つかりません。index.htmlと同じ場所に置いてください';
v.onloadedmetadata=()=>{for(const i of['go','t1','t2'])$(i).disabled=false;$('status').textContent='ボタンを押すと全画面になり、12/31 23:56:49に自動再生します'};
const LEAD=191000;let offset=0,armed=false,fired=0,midnight,parts=[],timers=[];
const now=()=>Date.now()+offset;
function setTarget(){const d=new Date(),y=d.getFullYear();midnight=+new Date(d-new Date(y,0,1)<52000?y:y+1,0,1)}
setTarget();
function arm(test){
  setTarget();offset=test===undefined?0:midnight-test-Date.now();armed=true;
  v.volume=0;v.play().then(()=>{if(now()<midnight-LEAD){v.pause();v.currentTime=0}v.volume=1}).catch(()=>v.volume=1);
  document.documentElement.requestFullscreen?.().catch(()=>{});
  navigator.wakeLock?.request('screen').catch(()=>{});
  $('btns').style.display='none';
}
$('go').onclick=()=>arm();$('t1').onclick=()=>arm(LEAD+3000);$('t2').onclick=()=>arm(8000);
const p2=n=>String(n).padStart(2,'0');
setInterval(()=>{
  const t=now(),d=new Date(t);$('clock').textContent=p2(d.getHours())+':'+p2(d.getMinutes())+':'+p2(d.getSeconds());
  if(!armed)return;
  const el=(t-(midnight-LEAD))/1000;
  if(el<0){const s=Math.ceil(-el);$('status').textContent='再生開始まで '+Math.floor(s/3600)+'時間'+p2(Math.floor(s/60)%60)+'分'+p2(s%60)+'秒';return}
  $('wait').style.display='none';v.style.visibility='visible';
  if(el<v.duration-.2){
    if(!v.seeking&&Math.abs(v.currentTime-el)>.35)v.currentTime=el;
    if(v.paused)v.play().catch(()=>{$('status').textContent='画面をクリックしてください';$('wait').style.display='flex'});
  }
  if(!fired&&t>=midnight)celebrate();
},50);
document.addEventListener('click',()=>{if(armed&&v.paused&&now()>=midnight-LEAD&&!v.ended)v.play()});
const R=(a,z)=>a+Math.random()*(z-a);
function burst(x,y){const h=R(0,360),W=c.width;for(let i=0;i<110;i++){const a=R(0,7),s=R(.2,1)*W/170;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:R(50,95),col:`hsl(${h+R(-20,20)},100%,65%)`,r:W/520,gr:.05})}}
function confetti(n){for(let i=0;i<n;i++)parts.push({x:R(0,c.width),y:R(-c.height*.5,0),vx:R(-1,1),vy:R(2,5),l:400,col:['#ffd45c','#fff1b8','#d99a1e','#ff4d6d','#fff'][i%5],r:c.width/260,gr:.01,f:R(0,7)})}
function celebrate(){
  fired=1;$('year').textContent=new Date(midnight).getFullYear();
  $('flash').classList.add('on');$('hny').classList.add('on');
  const shot=()=>burst(R(.08,.92)*c.width,R(.08,.6)*c.height);
  for(let i=0;i<7;i++)setTimeout(shot,i*130);confetti(350);
  setInterval(()=>{shot();if(Math.random()<.5)shot()},650);setInterval(()=>confetti(25),600);
  setTimeout(()=>$('hny').classList.add('small'),7000);
}
function size(){c.width=innerWidth;c.height=innerHeight}size();onresize=size;
let last=0;
(function draw(ts=0){
  requestAnimationFrame(draw);const k=Math.min((ts-last)/16.7||1,3);last=ts;
  g.clearRect(0,0,c.width,c.height);
  parts=parts.filter(p=>(p.l-=k)>0&&p.y<c.height+20);
  for(const p of parts){
    p.vy+=p.gr*k;if(p.f===undefined){p.vx*=.975;p.vy*=.975}
    p.x+=p.vx*k;p.y+=p.vy*k;g.fillStyle=p.col;g.globalAlpha=Math.min(1,p.l/30);
    if(p.f===undefined){g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}
    else{p.f+=.12*k;g.fillRect(p.x,p.y,p.r*2,p.r*1.3*Math.abs(Math.sin(p.f))+1)}
  }
})();
