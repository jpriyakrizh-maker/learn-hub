import Img from './Img.jsx'
import { IMAGES } from '../data/data.js'

const POINTS = [
  'Interactive Video Lessons & Code Sandboxes',
  'Industry-Recognized Certifications',
  'Lifetime Access to Course Updates',
  '24/7 Community & Dedicated Mentor Support',
]

export default function About() {
  return (
    <section id="about">
      <div className="wrap about rev">
        <div className="collage">
          <div className="yr"><b>10+</b>Years of Teaching<br />Excellence</div>
          <div className="a">👩‍🏫<Img src={IMAGES.aboutMain} alt="Instructor teaching a class" /></div>
          <div className="b">🖥️<Img src={IMAGES.aboutSmall} alt="Learning on a laptop" /></div>
        </div>
        <div>
          <span className="pill">ABOUT OUR PLATFORM</span>
          <h2>Learning Made Simple</h2>
          <p>
            LearnHub provides practical and affordable online courses designed to help students and
            professionals develop real-world skills. Whether you are starting a new career path or
            leveling up existing tech expertise, our curriculum is built for success.
          </p>
          <ul>
            {POINTS.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <div className="stats">
            <div><b>50+</b><small>Expert Instructors</small></div>
            <div><b>95%</b><small>Success Rate</small></div>
          </div>
        </div>
      </div>
    </section>
  )
}