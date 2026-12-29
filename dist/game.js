const canvas=document.getElementById('canvas'),ctx=canvas.getContext('2d');
const toolTip=document.getElementById('toolTip'), status=document.getElementById('status');
let W=0,H=0,tile=32,offsetX=0,offsetY=0,mouse={x:-99,y:-99,down:false};
let gold=500,day=1,hour=8,minutes=0,xp=12,farmLv=1,harvests=0;
const tools=['hoe','water','seed','parsnip'];
const names={hoe:'Hoe',water:'Watering Can',seed:'Seeds',parsnip:'Basket'};
const icons={hoe:'⛏',water:'🚿',seed:'🌱',parsnip:'🧺'};
let selected=0, crops=[];
const grid=[]; for(let y=0;y<20;y++){grid[y]=[];for(let x=0;x<26;x++)grid[y][x]={tilled:false,watered:false,crop:null,stage:0,age:0}}
const slots=document.getElementById('slots');
function renderSlots(){slots.innerHTML='';tools.forEach((t,i)=>{let s=document.createElement('div');s.className='slot'+(i===selected?' selected':'');let counts=[null,null,15,0];s.innerHTML=icons[t]+(counts[i]!=null?'<small>'+counts[i]+'</small>':'');s.onclick=()=>{selected=i;renderSlots()};slots.appendChild(s)})}
renderSlots();
function resize(){let r=canvas.getBoundingClientRect();canvas.width=Math.floor(r.width);canvas.height=Math.floor(r.height);W=canvas.width;H=canvas.height;tile=Math.max(22,Math.min(36,Math.floor(Math.min(W/22,H/12))));offsetX=Math.floor((W-tile*26)/2);offsetY=Math.floor((H-tile*20)/2)}
addEventListener('resize',resize);resize();
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
function sprite(x,y,c,shape=''){}
function worldToCell(px,py){return{x:Math.floor((px-offsetX)/tile),y:Math.floor((py-offsetY)/tile)}}
function draw(){ctx.clearRect(0,0,W,H);
 // soft grass
 ctx.fillStyle='#77ad4c';ctx.fillRect(0,0,W,H);
 for(let y=0;y<20;y++)for(let x=0;x<26;x++){let px=offsetX+x*tile,py=offsetY+y*tile;if((x+y)%3===0)rect(px,py,tile,tile,'#82b85a');else rect(px,py,tile,tile,'#79b151');rect(px+2,py+3,2,2,'#95c86a');rect(px+tile-5,py+tile-8,2,2,'#649d43')}
 // pond
 ctx.fillStyle='#67aeb1';ctx.beginPath();ctx.ellipse(offsetX+22*tile,offsetY+4*tile,tile*2.2,tile*1.5,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#4c8e87';ctx.lineWidth=4;ctx.stroke();ctx.fillStyle='#a9d5a4';ctx.beginPath();ctx.ellipse(offsetX+21.5*tile,offsetY+3.7*tile,tile*.5,tile*.25,0,0,Math.PI*2);ctx.fill();
 // paths and buildings
 ctx.fillStyle='#d9c18a';ctx.fillRect(offsetX+8*tile,offsetY,4*tile,tile*20);ctx.fillRect(offsetX,offsetY+10*tile,tile*26,tile*2);
 // house
 let hx=offsetX+tile*2,hy=offsetY+tile*.7;ctx.fillStyle='#9db8a5';ctx.beginPath();ctx.moveTo(hx-5,hy+35);ctx.lineTo(hx+67,hy-12);ctx.lineTo(hx+139,hy+35);ctx.closePath();ctx.fill();ctx.strokeStyle='#7d6a43';ctx.lineWidth=5;ctx.stroke();ctx.fillStyle='#f1dfad';ctx.fillRect(hx,hy+35,134,78);ctx.fillStyle='#6f9da2';ctx.fillRect(hx+18,hy+52,25,30);ctx.fillRect(hx+91,hy+52,25,30);ctx.fillStyle='#9a653d';ctx.fillRect(hx+55,hy+68,25,45);
 // shop / town edge
 ctx.fillStyle='#e6d09a';ctx.fillRect(offsetX+17*tile,offsetY+tile*.8,7*tile,4*tile);ctx.fillStyle='#a95d4d';ctx.fillRect(offsetX+17*tile,offsetY+tile*.8,7*tile,tile);ctx.fillStyle='#5d8d82';ctx.fillRect(offsetX+19*tile,offsetY+2*tile,tile*3,tile*1.4);
 // crops and soil
 for(let y=0;y<20;y++)for(let x=0;x<26;x++){let p=grid[y][x],px=offsetX+x*tile,py=offsetY+y*tile;if(p.tilled){ctx.fillStyle=p.watered?'#684936':'#92704a';ctx.fillRect(px+1,py+1,tile-2,tile-2);ctx.fillStyle=p.watered?'#7b6049':'#b18b62';for(let i=3;i<tile;i+=7)ctx.fillRect(px+i,py+4,2,tile-8)}if(p.crop){ctx.font=`${Math.floor(tile*.75)}px Georgia`;ctx.textAlign='center';ctx.textBaseline='middle';let icon=p.stage===0?'🌱':p.stage===1?'🌿':'🌽';ctx.fillText(icon,px+tile/2,py+tile/2)}}
 // NPC
 let nx=offsetX+17*tile,ny=offsetY+9*tile;ctx.fillStyle='#f3cda3';ctx.fillRect(nx+9,ny+5,14,16);ctx.fillStyle='#73503d';ctx.fillRect(nx+7,ny+2,18,8);ctx.fillStyle='#e6a65a';ctx.fillRect(nx+5,ny+21,22,19);ctx.font=`${tile*.7}px Georgia`;ctx.fillText('🌻',nx+16,ny+3);
 // player
 let c=worldToCell(mouse.x,mouse.y);let px=offsetX+12*tile+tile/2,py=offsetY+10*tile+tile/2;ctx.fillStyle='#31598a';ctx.beginPath();ctx.ellipse(px,py+10,12,7,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#dfb17d';ctx.fillRect(px-7,py-9,14,20);ctx.fillStyle='#754d35';ctx.fillRect(px-9,py-12,18,6);ctx.fillStyle='#4d7e43';ctx.fillRect(px-7,py-19,14,10);
 // highlight
 if(c.x>=0&&c.x<26&&c.y>=0&&c.y<20){ctx.strokeStyle='rgba(255,246,168,.95)';ctx.lineWidth=3;ctx.strokeRect(offsetX+c.x*tile+1,offsetY+c.y*tile+1,tile-2,tile-2)}
 requestAnimationFrame(draw)}
draw();
function updateClock(){minutes+=5;hour+=Math.floor(minutes/60);minutes%=60;if(hour>=22)endDay();document.getElementById('time').textContent='☀ '+String(hour).padStart(2,'0')+':'+String(minutes).padStart(2,'0')}
let clock=setInterval(updateClock,5000);
function useCell(c){if(c.x<0||c.y<0||c.x>=26||c.y>=20)return;let p=grid[c.y][c.x];if(selected===0){if(!p.tilled&&!p.crop){p.tilled=true;status.textContent='Soil tilled. Plant a parsnip seed.'}}if(selected===2){if(p.tilled&&!p.crop){p.crop='parsnip';p.stage=0;p.age=0;updateTasks();status.textContent='Parsnip planted!'}else if(p.crop)status.textContent='That soil is already planted.'}if(selected===1){if(p.crop&&!p.watered){p.watered=true;status.textContent='Crop watered.'}}if(selected===3){if(p.crop&&p.stage>=2){p.crop=null;p.stage=0;p.age=0;p.tilled=false;p.watered=false;gold+=35;harvests++;xp+=18;document.querySelectorAll('#tasks input')[0].checked=true;updateStats();status.textContent='Harvested a parsnip · +35g'}}}
function updateStats(){document.getElementById('gold').textContent='◆ '+gold+'g';document.getElementById('xpBar').style.width=Math.min(100,xp)+'%';if(xp>=100){xp-=100;farmLv++;document.getElementById('farmLv').textContent='Lv. '+farmLv}}
function updateTasks(){document.querySelectorAll('#tasks input')[0].checked=true}
function endDay(){day++;hour=6;minutes=0;for(let y=0;y<20;y++)for(let x=0;x<26;x++){let p=grid[y][x];if(p.crop&&p.watered)p.age++;if(p.age>=2)p.stage=2;else if(p.age>=1)p.stage=1;p.watered=false}document.getElementById('day').textContent='Spring '+day;status.textContent='A peaceful night passes...';setTimeout(()=>showDialog('Mayor Juniper','The valley is quiet tonight. Grow, rest, and enjoy the little things.'),300)}
document.getElementById('sleep').onclick=endDay;
canvas.addEventListener('mousemove',e=>{let r=canvas.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;toolTip.style.display='none'});
canvas.addEventListener('mousedown',e=>{let r=canvas.getBoundingClientRect();let c=worldToCell(e.clientX-r.left,e.clientY-r.top);useCell(c)}); 
canvas.addEventListener('touchstart',e=>{e.preventDefault();let r=canvas.getBoundingClientRect(),t=e.touches[0];let c=worldToCell(t.clientX-r.left,t.clientY-r.top);useCell(c)},{passive:false});
function showDialog(name,text){document.getElementById('npcName').textContent=name;document.getElementById('npcText').textContent=text;document.getElementById('dialog').classList.add('open')}
document.getElementById('closeDialog').onclick=()=>document.getElementById('dialog').classList.remove('open');
setTimeout(()=>showDialog('Mayor Juniper','Welcome to Sunnyvale! Till soil, plant seeds, and end the day to watch your farm grow.'),700);
