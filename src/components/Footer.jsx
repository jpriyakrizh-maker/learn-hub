import { useState } from 'react'

const QUICK = ['Home', 'Courses', 'About Us', 'Instructors', 'Testimonials']
const TOP = ['Web Development', 'Python Programming', 'Data Science & AI', 'UI/UX Design', 'Cloud Computing']

const SOCIAL = [
  { label: 'Twitter', href: 'https://twitter.com/', svg: <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /> },
  { label: 'LinkedIn', href: 'https://linkedin.com/', svg: <path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.69V21h-4z" /> },
  { label: 'GitHub', href: 'https://github.com/', svg: <path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" /> },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const join = (e) => {
    e.preventDefault()
    if (email.includes('@')) { setJoined(true); setEmail('') }
  }

  return (
    <footer id="contact">
      <div className="wrap">
        <div className="fg">
          <div>
            <a className="logo" href="#home" style={{ color: '#fff' }}><i>🎓</i>Learn<b>Hub</b></a>
            <p style={{ marginTop: 14 }}>
              LearnHub is a leading online learning platform empowering individuals worldwide to
              acquire practical skills, earn certifications, and transform their careers.
            </p>
            <div className="soc">
              {SOCIAL.map((x) => (
                <a key={x.label} href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.label} title={x.label}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">{x.svg}</svg>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h5>Quick Links</h5>
            <ul>{QUICK.map((q) => <li key={q}>{q}</li>)}</ul>
          </div>
          <div>
            <h5>Top Courses</h5>
            <ul>{TOP.map((q) => <li key={q}>{q}</li>)}</ul>
          </div>
          <div>
            <h5>Contact &amp; Newsletter</h5>
            <ul>
              <li>✉ learnhub@.com</li>
              <li>☎ +91 9876543210</li>
              <li>📍 San Francisco, SA, India</li>
            </ul>
            <p style={{ margin: '16px 0 0' }}>Subscribe for free tutorials &amp; updates:</p>
            <form className="sub" onSubmit={join}>
              <input
                type="email"
                placeholder="Enter your email"
                aria-label="Email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setJoined(false) }}
              />
              <button className="btn p sm" type="submit">{joined ? 'Joined ✓' : 'Join'}</button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  )
}
