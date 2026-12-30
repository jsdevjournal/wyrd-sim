const $=id=>document.getElementById(id)
let w=create(),selected=0,speed=1,stop=false,timer
// Earlier saves stored rendered messages. Translate only those fields on load.
function upgradeMessages(world){
  if(world.messageVersion===1)return world
  const legacy = [
    ["\u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e40\u0e04\u0e22\u0e0a\u0e34\u0e21\u0e1c\u0e25\u0e0a\u0e19\u0e34\u0e14\u0e19\u0e35\u0e49\u0e41\u0e25\u0e30\u0e2d\u0e22\u0e39\u0e48\u0e43\u0e01\u0e25\u0e49\u0e1e\u0e2d", "This fruit is nearby and still unfamiliar."],
    [" \u0e2b\u0e19\u0e48\u0e27\u0e22 \u0e08\u0e36\u0e07\u0e1b\u0e23\u0e31\u0e1a\u0e04\u0e48\u0e32\u0e17\u0e35\u0e48\u0e04\u0e32\u0e14\u0e44\u0e27\u0e49\u0e08\u0e32\u0e01 ", " energy. Estimate updated from "],
    [" \u0e2b\u0e19\u0e48\u0e27\u0e22 \u0e42\u0e14\u0e22\u0e04\u0e33\u0e19\u0e36\u0e07\u0e16\u0e36\u0e07\u0e23\u0e30\u0e22\u0e30\u0e40\u0e14\u0e34\u0e19\u0e14\u0e49\u0e27\u0e22", " energy. Travel distance also influenced the choice."],
    ["\u0e22\u0e31\u0e07\u0e2d\u0e34\u0e48\u0e21\u0e2d\u0e22\u0e39\u0e48 \u0e08\u0e36\u0e07\u0e40\u0e14\u0e34\u0e19\u0e2a\u0e33\u0e23\u0e27\u0e08\u0e23\u0e2d\u0e1a \u0e46", "Still full, so there\u2019s time to explore."],
    ["\u0e40\u0e1e\u0e34\u0e48\u0e07\u0e40\u0e01\u0e34\u0e14 \u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e40\u0e04\u0e22\u0e0a\u0e34\u0e21\u0e1c\u0e25\u0e44\u0e21\u0e49", "Newly born. No fruit tasted yet."],
    ["\u0e22\u0e31\u0e07\u0e21\u0e2d\u0e07\u0e44\u0e21\u0e48\u0e40\u0e2b\u0e47\u0e19\u0e1c\u0e25\u0e2a\u0e38\u0e01\u0e43\u0e19\u0e23\u0e30\u0e22\u0e30", "No ripe fruit in sight."],
    ["\u0e2d\u0e22\u0e32\u0e01\u0e25\u0e2d\u0e07\u0e0a\u0e34\u0e21\u0e40\u0e1e\u0e37\u0e48\u0e2d\u0e40\u0e23\u0e35\u0e22\u0e19\u0e23\u0e39\u0e49", "Trying a sample out of curiosity."],
    ["\u0e21\u0e32\u0e19\u0e32\u0e40\u0e1b\u0e25\u0e35\u0e48\u0e22\u0e19\u0e17\u0e34\u0e28 \u0e15\u0e2d\u0e19\u0e19\u0e35\u0e49", "Mana shifted. "],
    ["\u0e04\u0e32\u0e14\u0e27\u0e48\u0e32\u0e08\u0e30\u0e44\u0e14\u0e49\u0e1e\u0e25\u0e31\u0e07 ", "Expected yield: "],
    ["\u0e43\u0e2b\u0e49\u0e1e\u0e25\u0e31\u0e07\u0e21\u0e32\u0e01\u0e01\u0e27\u0e48\u0e32", " gives more energy."],
    ["\u0e1c\u0e25\u0e19\u0e35\u0e49\u0e43\u0e2b\u0e49\u0e1e\u0e25\u0e31\u0e07 ", "Yield: "],
    [" \u00b7 \u0e04\u0e32\u0e14\u0e44\u0e27\u0e49 ", " \u00b7 Estimate: "],
    [" \u0e44\u0e14\u0e49\u0e1e\u0e25\u0e31\u0e07 ", " \u00b7 Yield: "],
    ["\u0e2a\u0e33\u0e23\u0e27\u0e08\u0e17\u0e38\u0e48\u0e07", "Exploring the meadow"],
    ["\u0e1c\u0e25\u0e17\u0e31\u0e1a\u0e17\u0e34\u0e21", "Ruby fruit"],
    ["\u0e27\u0e31\u0e19\u0e17\u0e35\u0e48 ", "Day "],
    ["\u0e1c\u0e25\u0e04\u0e23\u0e32\u0e21", "Indigo fruit"],
    [" \u0e40\u0e1b\u0e47\u0e19 ", " to "],
    ["\u0e44\u0e1b\u0e2b\u0e32", "Heading for "],
    ["\u0e0a\u0e34\u0e21", "Tasted "]
  ]
  function translate(text){
    for(const [from,to] of legacy) text=text.replaceAll(from,to)
    return text
  }
  function convertEvent(event){
    event.time=translate(event.time)
    event.msg=translate(event.msg)
  }
  for(const a of world.agents){
    a.action=translate(a.action)
    a.why=translate(a.why)
    a.history.forEach(convertEvent)
  }
  world.events.forEach(convertEvent)
  world.messageVersion=1
  return world
}
try{let saved=JSON.parse(localStorage.wyrd1);if(saved?.agents)w=upgradeMessages(saved)}catch{}
function save(){try{localStorage.wyrd1=JSON.stringify(w)}catch{}}
const slime=(i,size='100%')=>`<svg width="${size}" viewBox="0 0 24 20" shape-rendering="crispEdges"><ellipse cx="12" cy="17" rx="11" ry="2.5" fill="#152e4499"/><path fill="${colors[i]}" stroke="#212339" stroke-width="1.3" d="M2 16V10H4V7H6V5H9V3H15V5H18V7H20V10H22V16H19V18H5V16Z"/><path fill="#fff9" d="M6 9V7H9V5H13V7H10V9Z"/><path fill="#fff4" d="M4 13H20V16H4Z"/><path fill="#231d36" d="M8 10H10V14H8ZM15 10H17V14H15ZM11 14H14V15H11Z"/><path fill="#ef878b" d="M5 13H8V14H5ZM17 13H20V14H17Z"/></svg>`
const berry=(k,size='100%')=>`<svg width="${size}" viewBox="0 0 20 21"><path fill="#8ade70" stroke="#293a26" d="M10 10Q1 10 2 3Q10 2 10 10Q10 0 18 1Q18 8 10 10"/><circle cx="10" cy="13" r="7" fill="${k?'#617aff':'#fa4560'}" stroke="#342241" stroke-width="1.6"/><circle cx="8" cy="11" r="2" fill="white"/></svg>`
function setup(){
 $('legend').innerHTML=fruit.map((f,k)=>'<span>'+berry(k,19)+' '+f+'</span>').join('')+'<span class=push>Select a slime to see its memories</span>'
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
 $('detail').innerHTML=`<div class=row><h2 style="color:${colors[a.i]}">${names[a.i]}</h2><small>Age ${Math.floor(w.t/288)}d ${Math.floor(w.t/12)%24}h</small></div>
 <div id=stats><div class=row>Energy <b>${Math.round(a.e)}%</b></div><progress max=100 value="${a.e}"></progress></div>
 <div class=info><b>${a.action}</b><p>${a.why}</p><small>Ripe fruit in sight: ${seen}</small></div>
 <hr><h3>Food memory</h3><small>Expected energy per fruit</small>
 ${fruit.map((f,k)=>`<div class=row style="margin-top:8px"><span>${berry(k,21)} ${f}</span><small>Bites: ${a.count[k]}</small><b class=gold>${a.count[k]?a.v[k].toFixed(1):'—'}</b></div>`).join('')}
 <div class=history>${a.history[0]?'Last meal · '+a.history[0].msg:'No meals yet'}</div>
 `
 $('rich').innerText=fruit[w.rich];$('change').onclick=()=>{change(w);save();render()}
 $('events').innerHTML=w.events.map(e=>`<div class=entry><time>${e.time}</time><b style="color:${colors[e.i]||'#cdaaff'}">${names[e.i]||'World'}</b><span>${e.msg}</span></div>`).join('')||'<p class=dim>Six slimes have hatched. Waiting for the first bite…</p>'
}
function run(){
clearInterval(timer);$('pause').innerText=stop?'▶ Play':'Ⅱ Pause'
document.querySelectorAll('[data-s]').forEach(el=>{el.classList.toggle('on',+el.dataset.s===speed);el.onclick=()=>{speed=+el.dataset.s;stop=false;run()}})
$('map').style.setProperty('--tick',320/speed+'ms')
if(!stop)timer=setInterval(()=>{if(document.hidden||$('modal').open)return;tick(w);render();if(w.t%12===0)save()},320/speed)
}
$('pause').onclick=()=>{stop=!stop;run()}
function dialog(reset){
 $('title').innerText=reset?'Reset the world?':'How slimes learn'
 $('description').innerText=reset?'This permanently replaces the current world, memories and log in this browser.':'Each slime starts with an estimate of 16 energy per fruit. When hungry, it weighs expected energy, distance and curiosity.\n\nA fruit yields 34 or 7 energy. Each bite moves the estimate 20–37.5% closer to the actual yield, depending on the slime. Try 4× speed, then swap mana and watch how long old habits last.\n\nSlimes can still move at zero energy. The world saves locally when storage is available and pauses when the tab is hidden.'
 $('yes').hidden=!reset;$('modal').showModal()
}
$('reset').onclick=()=>dialog(true);$('help').onclick=()=>dialog(false)
$('yes').onclick=()=>{w=create();selected=0;speed=1;stop=false;save();setup();run();$('modal').close()}
window.addEventListener('pagehide',save);setup();run()
