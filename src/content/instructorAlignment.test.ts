/// <reference types="vite/client" />
import {describe,it,expect} from 'vitest'
import key from '../../docs/WP4_REVISED_INSTRUCTOR_KEY.md?raw'
import guide from '../../docs/MODULE_01_INSTRUCTOR_GUIDE.md?raw'
import {assessmentVersion,scenarioQuestions,practicalCriteria} from './revisedAssessment'
import {revisedLessons,lessonBlocks} from './revisedLessons'
describe('instructor alignment',()=>{
 it('checks every documented scenario answer against the shipped assessment',()=>{
  const rows=[...key.matchAll(/^\| (K\d+) \| ([ABC]) \| (.+) \|$/gm)]
  expect(rows).toHaveLength(scenarioQuestions.length)
  expect(rows.map(([,id])=>id)).toEqual(scenarioQuestions.map(q=>q.id))
  rows.forEach(([,id,letter,reason],i)=>{
   const q=scenarioQuestions[i]
   expect(q.id,id).toBe(id)
   expect(q.correct,id).toBe('ABC'.indexOf(letter))
   expect(/Critical\./.test(reason),id).toBe(q.critical)
   expect(revisedLessons.some(l=>l.id===q.lesson&&l.block!=='X'),id).toBe(true)
  })
 })
 it('uses the current key and assessment version in the instructor guide',()=>{
  expect(guide).toContain(assessmentVersion)
  expect(key).toContain(assessmentVersion)
  expect(guide).toContain('(WP4_REVISED_INSTRUCTOR_KEY.md)')
  expect(guide).toContain('8/10')
  expect(guide).toContain(scenarioQuestions.filter(q=>q.critical).map(q=>q.id).join('/'))
  expect(practicalCriteria).toHaveLength(5)
  expect(revisedLessons.filter(l=>l.block!=='X')).toHaveLength(19)
 })
 it('all core retrieval stops have separate concealed answer guides',()=>{
  const stops=revisedLessons.filter(l=>l.retrieval)
  expect(stops.map(l=>l.block)).toEqual(['A','B','C','D'])
  for(const l of stops){
   const blocks=lessonBlocks(l.retrieval!)
   expect(blocks[0].kind,l.id).toBe('text')
   expect(blocks.some(b=>b.kind==='answer'&&b.text.trim().length>0),l.id).toBe(true)
  }
 })
 it('every learner lesson except reference glossary includes practice feedback',()=>{
  for(const l of revisedLessons.filter(l=>l.id!=='glossary')){
   const blocks=lessonBlocks(l.body)
   expect(blocks.some(b=>b.kind==='answer'&&b.text.trim().length>0),l.id).toBe(true)
   for(const b of blocks.filter(b=>b.kind==='table'))expect(b.rows!.every(r=>r.length===b.rows![0].length),l.id).toBe(true)
  }
 })
})
