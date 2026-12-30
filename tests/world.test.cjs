const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const source = fs.readFileSync(require.resolve('../world.js'), 'utf8')
function model() {
  const math = Object.create(Math)
  math.random = () => 0.5
  return vm.runInNewContext(source + '\n;({create, tick, change, visible})', {Math: math})
}

test('storyboard: a mana swap changes yields without rewriting memories', () => {
  const {create, tick, change} = model()
  const w = create()
  const [lumi, other] = w.agents
  const p = w.plants[0]
  // Isolate one meal at a time. Bypass travel and regeneration in this fixture only.
  function bite() {
    Object.assign(lumi, {x:p.x, y:p.y, goal:0, wait:0, e:50})
    p.ready = w.t
    tick(w)
  }
  bite()
  bite()
  assert.equal(lumi.v[0].toFixed(2), '22.48')
  const before = JSON.stringify(w.agents)
  change(w)
  assert.equal(JSON.stringify(w.agents), before)
  bite()
  assert.equal(lumi.v[0].toFixed(3), '19.384')
  assert.equal(lumi.v[1], 16)
  assert.equal(other.v[0], 16)
  assert.equal(lumi.count[0], 3)
})

test('perception excludes fruit at the range boundary and unripe plants', () => {
  const {create,visible} = model()
  const w = create()
  w.plants = [{x:28,y:0,ready:0},{x:1,y:0,ready:1},{x:27,y:0,ready:0}]
  const seen = visible(w,{x:0,y:0})
  assert.equal(seen.length,1)
  assert.equal(seen[0],w.plants[2])
})

test('two equally distant fruits: learned estimates affect choice, hidden mana does not', () => {
  const {create,tick} = model()
  function choice(rich, estimates) {
    const w = create()
    const a = w.agents[0]
    w.agents = [a]
    Object.assign(a,{x:40,y:40,v:estimates,e:60})
    w.rich = rich
    w.plants = [0,1].map(k=>({x:30+20*k,y:40,k,ready:0}))
    tick(w)
    return a.goal
  }
  assert.equal(choice(0,[30,10]),0)
  assert.equal(choice(1,[30,10]),0)
  assert.equal(choice(1,[10,30]),1)
})
