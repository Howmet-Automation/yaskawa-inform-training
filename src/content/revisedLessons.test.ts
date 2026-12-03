import {describe,it,expect} from 'vitest'
import {revisedLessons,lessonBlocks} from './revisedLessons'
import {lessons} from './module01'
describe('revised lesson inventory and content',()=>{
 it('preserves each existing lesson exactly once',()=>{const ids=revisedLessons.map(l=>l.id);expect(new Set(ids).size).toBe(22);expect([...ids].sort()).toEqual(lessons.map(l=>l.id).sort())})
 it('has four core stopping points',()=>expect(revisedLessons.filter(l=>l.retrieval).map(l=>l.block)).toEqual(['A','B','C','D']))
 it('does not display author or draft gate sections',()=>{for(const l of revisedLessons)expect(l.body).not.toMatch(/^Author notes:|^## Draft gate/m)})
 it('hides standalone and inline solutions while retaining prompts',()=>{expect(lessonBlocks('**Practice.** Predict first. Key: answer.\n- Hint: think\n- Example solution: next')).toEqual([{kind:'text',text:'**Practice.** Predict first.'},{kind:'answer',text:'answer.'},{kind:'hint',text:'think'},{kind:'answer',text:'next'}])})
 it('preserves code and rectangular tables',()=>{const blocks=lessonBlocks('```text\nWAIT IN#(1)=ON\n```\n| A | B |\n|---|---|\n| 1 | 2 |');expect(blocks[0].text).toBe('WAIT IN#(1)=ON');expect(blocks[1].rows).toEqual([['A','B'],['1','2']])})
})

describe('answer-free learner material',()=>{
 it('does not turn a colon in an ordinary prompt into an answer disclosure',()=>{
  const prompt='- Last lesson actually reviewed:\n- Which exercises needed a hint or solution:\n- Approximate time spent studying:'
  expect(lessonBlocks(prompt)).toEqual([{kind:'list',text:'Last lesson actually reviewed:\nWhich exercises needed a hint or solution:\nApproximate time spent studying:',ordered:false}])
 })
 it('retains list boundaries for real hints and labeled answers',()=>{
  expect(lessonBlocks('- Write your prediction.\n- Hint: think about the condition.\n- Solution: explain the blocked wait.')).toEqual([{kind:'list',text:'Write your prediction.',ordered:false},{kind:'hint',text:'think about the condition.'},{kind:'answer',text:'explain the blocked wait.'}])
 })
 it('does not produce empty disclosures for a blank label',()=>{
  expect(lessonBlocks('Answer:')).toEqual([{kind:'text',text:'Answer:'}])
 })
})
