import test from 'node:test'
import assert from 'node:assert/strict'
import {match,programs} from './site/catalog.js'

// Isolate eligibility from the actual round closing dates.
const check=(id,profile)=>match({...programs.find(p=>p.id===id),deadline:'2100-01-01T00:00:00Z'},profile)
const student={level:'Undergraduate',status:'US citizen',need:'Yes',college:'Yes'}

test('need does not override TheDream.US status exclusions',()=>{
  for(const status of [student.status,'US permanent resident','Other federal aid–eligible status','International student','Temporary nonimmigrant']){
    const result=check('dream',{...student,status})
    assert.ok(result.blocked && result.score<0)
    assert.match(result.blocks.join(' '),/status is excluded/)
  }
  assert.equal(check('hollings',student).blocked,false)
})

test('unknown status remains unresolved; missing need still blocks',()=>{
  for(const status of [undefined,'Skip','Other status']){
    const result=check('dream',{...student,status})
    assert.equal(result.blocked,false)
    assert.match(result.gaps.join(' '),/Status eligibility unknown/)
    assert.equal(check('dream',{...student,status,need:'No'}).blocked,true)
  }
})

test('a master’s level blocks NIST even with matching status, field and enrollment answer',()=>{
  const profile={...student,field:'Science',region:'United States',level:'Master’s'}
  const result=check('nist',profile)
  assert.ok(result.blocked && result.score<0)
  assert.match(result.blocks.join(' '),/Study level mismatch/)
  assert.equal(check('oist',profile).blocked,false)
  for(const level of [undefined,'Any','Undergraduate','Research']){
    assert.equal(check('nist',{...profile,level}).blocked,false)
  }
})
