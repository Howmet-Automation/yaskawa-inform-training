/// <reference types="vite/client" />
import {useEffect,useRef} from 'react'
import {Link} from 'react-router-dom'
import handout from '../../docs/MODULE_01_FIRST_SESSION_HANDOUT.md?raw'
import RevisedLessonContent from '../components/learning/RevisedLessonContent'

const trainingPath='/module/01/revised'
const trainingUrl='https://howmet-automation.github.io/yaskawa-inform-training/#'+trainingPath
// Only the learner handout is imported, never the instructor key or pilot record.
const [title,...parts]=handout.trim().replace(/\r\n/g,'\n').split(/\n(?=#{2,3} )/)
const [heading,...intro]=title.split('\n')
export default function FirstStudySession(){
 const headingRef=useRef<HTMLHeadingElement>(null)
 useEffect(()=>{headingRef.current?.focus()},[])
 return <article className="course-home print-sheet first-study">
  <h1 ref={headingRef} tabIndex={-1}>{heading.replace(/^# /,'')}</h1>
  <div className="no-print first-study-actions">
   <Link className="primary-link" to={trainingPath}>Open or resume Module 1</Link>
   <button onClick={()=>window.print()}>Print study handout</button>
  </div>
  <RevisedLessonContent source={intro.join('\n').replace('[revised training page]('+trainingUrl+')','revised training page')}/>
  {parts.map((part,i)=>{
   const [label,...body]=part.split('\n')
   const Tag=label.startsWith('### ')?'h3':'h2'
   return <section key={i}><Tag>{label.replace(/^#{2,3} /,'')}</Tag><RevisedLessonContent source={body.join('\n')}/></section>
  })}
  <p className="first-study-address">Training page: <a href={trainingUrl}>{trainingUrl}</a></p>
  <p className="no-print"><Link to={trainingPath}>Return to your saved lesson</Link></p>
 </article>
}
