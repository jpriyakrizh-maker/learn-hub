import { useState } from 'react'
import CourseCard from './CourseCard.jsx'
import { COURSES, CATEGORIES } from '../data/data.js'

export default function Courses() {
  const [active, setActive] = useState('all')
  const list = active === 'all' ? COURSES : COURSES.filter((c) => c.cat === active)

  return (
    <section id="courses">
      <div className="wrap">
        <div className="title rev">
          <h2>Popular Courses</h2>
          <p>Choose from top-rated courses designed by industry experts to launch your career.</p>
        </div>
        <div className="tabs">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              className={'tab' + (active === c.key ? ' on' : '')}
              onClick={() => setActive(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="grid3">
          {list.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </div>
    </section>
  )
}
