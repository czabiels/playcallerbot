import {lookup} from './lookup.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
test('profiles carry evidence and separate untested ideas',()=>{
 for(const p of lookup()){
  assert.ok(p.name&&p.period&&p.role&&p.evidence&&p.team&&p.sources.length)
  for(const url of p.sources)assert.equal(new URL(url).protocol,'https:')
  assert.equal(p.currentAssignmentVerified,false)
  assert.equal(p.filmReview.status,'pending')
  assert.ok(p.filmReview.hypothesis&&p.filmReview.filmCheck)
 }
})
test('search separates sides and handles missing callers',()=>{
 assert.equal(lookup('Chiefs defense')[0].name,'Steve Spagnuolo')
 assert.equal(lookup('Chiefs offense')[0].name,'Andy Reid')
 assert.equal(lookup('army')[0].role,'system only')
 assert.deepEqual(lookup('unknown school'),[])
})
test('both sides in both leagues',()=>{
 for(const l of ['NFL','NCAA D1'])for(const s of ['offense','defense'])assert.ok(lookup(l+' '+s).length)
})
