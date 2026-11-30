import Img from './Img.jsx'
import { IMAGES } from '../data/data.js'

export default function Hero() {
  return (
    <div className="wrap hero" id="home">
      <div>
        <span className="pill">✨ New batches open</span>
        <h1>
          Learn New Skills.
          <br />
          <span>Build Your Future.</span>
        </h1>
        <p>
          Learn practical skills from expert instructors and take your career to the next level.
          Master in-demand technologies with real projects.
        </p>
        <div className="btns">
          <a className="btn p" href="#courses">Explore Courses →</a>
          <a className="btn w" href="#about">▷ Start Learning</a>
        </div>
      </div>

      <div className="vis">
        <div className="img">
          <svg viewBox="0 0 300 200" fill="none">
            <rect x="40" y="24" width="220" height="134" rx="10" fill="#0f172a" />
            <rect x="48" y="32" width="204" height="118" rx="6" fill="#1e293b" />
            <rect x="58" y="44" width="70" height="8" rx="4" fill="#14b88a" />
            <rect x="58" y="60" width="130" height="6" rx="3" fill="#475569" />
            <rect x="58" y="74" width="100" height="6" rx="3" fill="#475569" />
            <rect x="58" y="94" width="60" height="40" rx="6" fill="#7c3aed" />
            <rect x="126" y="94" width="60" height="40" rx="6" fill="#0ea5e9" />
            <rect x="194" y="94" width="50" height="40" rx="6" fill="#f59e0b" />
            <path d="M20 170h260l-18-12H38z" fill="#cbd5e1" />
          </svg>
          <Img src={IMAGES.hero} alt="Students learning together" />
        </div>
        <div className="float f1">
          <em style={{ background: '#8b5cf6' }}>👥</em>
          <div><b>10K+ Students</b><small>Enrolled Worldwide</small></div>
        </div>
        <div className="float f2">
          <em style={{ background: '#14b88a' }}>🏅</em>
          <div><b>Certified Learning</b><small>Industry Verified</small></div>
        </div>
        <div className="float f3">
          <em style={{ background: '#3b82f6' }}>📖</em>
          <div><b>100+ Courses</b><small>Top Rated Content</small></div>
        </div>
      </div>
    </div>
  )
}