import { WHY } from '../data/data.js'

export default function WhyUs() {
  return (
    <section>
      <div className="wrap">
        <div className="title rev">
          <h2>Why Learn With Us?</h2>
          <p>A modern, student-first learning experience engineered to deliver real career outcomes.</p>
        </div>
        <div className="why rev">
          {WHY.map((w) => (
            <div key={w.title}>
              <i>{w.icon}</i>
              <h4>{w.title}</h4>
              <p>{w.text}</p>
              <span>{w.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
