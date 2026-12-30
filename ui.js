const $=id=>document.getElementById(id)
let w=create(),selected=0,speed=1,stop=false,timer
try{let saved=JSON.parse(localStorage.wyrd1);if(saved?.agents)w=saved}catch{}
function save(){try{localStorage.wyrd1=JSON.stringify(w)}catch{}}
const slime=(i,size='100%')=>`<svg width="${size}" viewBox="0 0 24 20" shape-rendering="crispEdges"><ellipse cx="12" cy="17" rx="11" ry="2.5" fill="#152e4499"/><path fill="${colors[i]}" stroke="#212339" stroke-width="1.3" d="M2 16V10H4V7H6V5H9V3H15V5H18V7H20V10H22V16H19V18H5V16Z"/><path fill="#fff9" d="M6 9V7H9V5H13V7H10V9Z"/><path fill="#fff4" d="M4 13H20V16H4Z"/><path fill="#231d36" d="M8 10H10V14H8ZM15 10H17V14H15ZM11 14H14V15H11Z"/><path fill="#ef878b" d="M5 13H8V14H5ZM17 13H20V14H17Z"/></svg>`
const berry=(k,size='100%')=>`<svg width="${size}" viewBox="0 0 20 21"><path fill="#8ade70" stroke="#293a26" d="M10 10Q1 10 2 3Q10 2 10 10Q10 0 18 1Q18 8 10 10"/><circle cx="10" cy="13" r="7" fill="${k?'#617aff':'#fa4560'}" stroke="#342241" stroke-width="1.6"/><circle cx="8" cy="11" r="2" fill="white"/></svg>`
function setup(){
 $('legend').innerHTML=fruit.map((f,k)=>'<span>'+berry(k,19)+' '+f+'</span>').join('')+'<span class=push>แตะสไลม์เพื่อดูความจำ</span>'
 $('map').innerHTML=w.plants.map((p,i)=>`<div class=berry id=p${i} style="left:${p.x}%;top:${p.y}%">${berry(p.k)}</div>`).join('')+names.map((n,i)=>`<button class=agent id=a${i} onclick="pick(${i})">${slime(i)}<span>${n}</span></button>`).join('')
 $('tabs').innerHTML=names.map((n,i)=>`<button aria-label="${n}" title="${n}" id=t${i} onclick="pick(${i})">${slime(i,30)}</button>`).join('')
 render()
}
function pick(i){selected=i;render()}
function render(){
 $('clock').innerText=clock(w.t)
 w.plants.forEach((p,i)=>$('p'+i).hidden=p.ready>w.t)
 w.agents.forEach(a=>{let el=$('a'+a.i);el.style.left=a.x+'%';el.style.top=a.y+'%';el.classList.toggle('chosen',a.i===selected);$('t'+a.i).classList.toggle('on',selected===a.i)})
 let a=w.agents[selected],seen=visible(w,a).length
 $('detail').innerHTML=`<div class=row><h2 style="color:${colors[a.i]}">${names[a.i]}</h2><small>อายุ ${Math.floor(w.t/288)} วัน ${Math.floor(w.t/12)%24} ชม.</small></div>
 <div id=stats><div class=row>พลังงาน <b>${Math.round(a.e)}%</b></div><progress max=100 value="${a.e}"></progress></div>
 <div class=info><b>${a.action}</b><p>${a.why}</p><small>มองเห็นผลสุก ${seen} ผล</small></div>
 <hr><h3>ความจำเรื่องอาหาร</h3><small>พลังที่คาดว่าจะได้ต่อผล</small>
 ${fruit.map((f,k)=>`<div class=row style="margin-top:8px"><span>${berry(k,21)} ${f}</span><small>ชิม ${a.count[k]} ครั้ง</small><b class=gold>${a.count[k]?a.v[k].toFixed(1):'—'}</b></div>`).join('')}
 <div class=history>${a.history[0]?'ล่าสุด · '+a.history[0].msg:'ยังไม่มีประสบการณ์ชิม'}</div>
 `
 $('rich').innerText=fruit[w.rich];$('change').onclick=()=>{change(w);save();render()}
 $('events').innerHTML=w.events.map(e=>`<div class=entry><time>${e.time}</time><b style="color:${colors[e.i]||'#cdaaff'}">${names[e.i]||'โลก'}</b><span>${e.msg}</span></div>`).join('')||'<p class=dim>สไลม์เพิ่งเกิดทั้ง 6 ตัว รอการชิมครั้งแรก…</p>'
}
function run(){
clearInterval(timer);$('pause').innerText=stop?'▶ เล่น':'Ⅱ หยุด'
document.querySelectorAll('[data-s]').forEach(el=>{el.classList.toggle('on',+el.dataset.s===speed);el.onclick=()=>{speed=+el.dataset.s;stop=false;run()}})
$('map').style.setProperty('--tick',320/speed+'ms')
if(!stop)timer=setInterval(()=>{if(document.hidden||$('modal').open)return;tick(w);render();if(w.t%12===0)save()},320/speed)
}
$('pause').onclick=()=>{stop=!stop;run()}
function dialog(reset){
 $('title').innerText=reset?'เริ่มโลกใหม่?':'สไลม์เรียนรู้อย่างไร'
 $('description').innerText=reset?'ความจำและบันทึกเดิมในเบราว์เซอร์นี้จะหายไป':'สไลม์ทั้ง 6 ตัวเริ่มจากค่าเดาเท่ากันที่ 16 หน่วย เมื่อหิวจะเลือกผลสุกที่มองเห็นโดยชั่งน้ำหนักพลังที่คาดไว้ ระยะทาง และความอยากลอง\n\nผลไม้ให้พลัง 34 หรือ 7 หน่วย แต่ละครั้งที่ชิมจะปรับค่าเดาเข้าหาผลจริง 20–37.5% ตามแต่ละตัว ลองเร่ง 4× แล้วสลับมานาเพื่อดูว่าความจำเก่ายังมีผลแค่ไหน\n\nเวอร์ชันนี้จำลองเฉพาะการเลือกอาหาร พลังงานหมดแล้วยังเดินได้ บันทึกอัตโนมัติเมื่อเบราว์เซอร์อนุญาต และหยุดเมื่อซ่อนแท็บ'
 $('yes').hidden=!reset;$('modal').showModal()
}
$('reset').onclick=()=>dialog(true);$('help').onclick=()=>dialog(false)
$('yes').onclick=()=>{w=create();selected=0;speed=1;stop=false;save();setup();run();$('modal').close()}
window.addEventListener('pagehide',save);setup();run()
