import { useState } from 'react'
import InstructorCard from './InstructorCard.jsx'
import { INSTRUCTORS } from '../data/data.js'

export default function Instructors() {
  // only one card is open at a time; click the same card again to close it
  const [openName, setOpenName] = useState(null)

  return (
    <section id="instructors">
      <div className="wrap">
        <div className="title rev">
          <h2>Meet Our Expert Instructors</h2>
          <p>Learn from top industry practitioners dedicated to guiding your learning journey.</p>
        </div>
        <div className="team rev">
          {INSTRUCTORS.map((p) => (
            <InstructorCard
              key={p.name}
              person={p}
              open={openName === p.name}
              onToggle={() => setOpenName(openName === p.name ? null : p.name)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
