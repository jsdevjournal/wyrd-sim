const names=['Lumi','Pico','Mochi','Finn','Iris','Sol'], colors=['#81f7d0','#ffd35c','#ffa1ae','#83c8ff','#cea0ff','#ff965d'],fruit=['Ruby fruit','Indigo fruit'],dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
function create(){
 let plants=[[29,38],[68,33],[43,65],[76,57],[54,45],[21,59]].map(([x,y],i)=>({x,y,k:i%2,ready:0}))
 return {messageVersion:1,t:0,rich:0,plants,events:[],agents:[[39,47],[57,31],[33,62],[65,62],[71,45],[48,55]].map(([x,y],i)=>({x,y,i,e:66+i*4,rate:.2+i*.035,curious:.12+i*.045,v:[16,16],count:[0,0],goal:null,wait:0,action:'Exploring the meadow',why:'Newly born. No fruit tasted yet.',history:[]}))}
}
function clock(t){let m=(420+t*5)%1440;return 'Day '+(1+Math.floor((420+t*5)/1440))+' · '+String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function logEvent(w,a,msg){let record={i:a?.i,time:clock(w.t),msg};w.events.unshift(record);w.events.length=Math.min(60,w.events.length);if(a){a.history.unshift(record);a.history.length=Math.min(12,a.history.length)}}
function change(w){w.rich=1-w.rich;logEvent(w,null,'Mana shifted. '+fruit[w.rich]+' gives more energy.')}
function visible(w,a){return w.plants.filter(p=>p.ready<=w.t&&dist(a,p)<28)}
function tick(w){
 w.t++
 for(let a of w.agents){
 a.e=Math.max(0,a.e-.44)
 if(a.wait>0){a.wait--;continue}
 let p=w.plants[a.goal]
 if(p&&p.ready>w.t){a.goal=null;p=null}
 if(!p&&(!a.walk||dist(a,a.walk)<1||visible(w,a).length&&a.e<82)){
 let options=visible(w,a).map(b=>({b,score:a.v[b.k]+8/(1+a.count[b.k])-dist(a,b)*.33+Math.random()*4})).sort((x,y)=>y.score-x.score)
 if(options.length&&a.e<82){
 let explore=Math.random()<a.curious
 p=options[explore?Math.floor(Math.random()*options.length):0].b;a.goal=w.plants.indexOf(p);a.walk=null
 a.action='Heading for '+fruit[p.k];a.why=explore?'Trying a sample out of curiosity.':!a.count[p.k]?'This fruit is nearby and still unfamiliar.':'Expected yield: '+Math.round(a.v[p.k])+' energy. Travel distance also influenced the choice.'
 }else{
 a.walk={x:19+Math.random()*59,y:32+Math.random()*34}
 a.action='Exploring the meadow';a.why=a.e>=82?'Still full, so there’s time to explore.':'No ripe fruit in sight.'
 }}
 let target=p||a.walk,d=dist(a,target)
 if(p&&d<1.6){
 let gain=p.k===w.rich?34:7,old=a.v[p.k]
 a.v[p.k]+=a.rate*(gain-old);a.count[p.k]++;a.e=Math.min(100,a.e+gain)
 p.ready=w.t+32;a.goal=null;a.wait=5;a.action='Tasted '+fruit[p.k]
 a.why='Yield: '+gain+' energy. Estimate updated from '+old.toFixed(1)+' to '+a.v[p.k].toFixed(1)
 logEvent(w,a,'Tasted '+fruit[p.k]+' · Yield: '+gain+' · Estimate: '+old.toFixed(1)+' → '+a.v[p.k].toFixed(1))
 }else{let f=Math.min(1,1.5/(d||1));a.x+=(target.x-a.x)*f;a.y+=(target.y-a.y)*f}
 }
}
