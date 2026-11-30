import { useEffect, useState } from 'react'
import { TESTIMONIALS } from '../data/data.js'

// Photos are kept right here, so nothing else is needed
const PHOTOS = {
  'Aaliyah Patel': 'https://media.licdn.com/dms/image/v2/D4E03AQG_3kDQwVl1Aw/profile-displayphoto-scale_200_200/B4EZxHgluCGcAY-/0/1770726252807?e=2147483647&v=beta&t=Dr5o5WG7nMWy7kGutfwypw8g-zd07egVHjs_z8wLYks',
  'Rahul Verma': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmr_n_2E1seGAyTK7IJlOB_dX2EwPfABwO0aKae4-itdvMQJlfNt_fegBs&s=10',
  'Meera Krishnan': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9bV5X8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1Q8v1', 
}

function Avatar({ name, initials, src }) {
  const [failed, setFailed] = useState(false)
  const box = {
    width: 56,
    height: 56,
    borderRadius: '50%',
    overflow: 'hidden',
    flex: '0 0 56px',
    display: 'grid',
    placeItems: 'center',
    background: 'linear-gradient(135deg,#f59e0b,#14b88a)',
    color: '#fff',
    fontWeight: 700,
    fontStyle: 'normal',
  }
  if (!src || failed) return <span style={box}>{initials}</span>
  return (
    <img
      src={src}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ ...box, objectFit: 'cover', display: 'block' }}
    />
  )
}

export default function Testimonials() {
  const [i, setI] = useState(0)
  const n = TESTIMONIALS.length
  const go = (k) => setI((k + n) % n)

  // auto-advance every 6s; the timer restarts whenever the slide changes
  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % n), 6000)
    return () => clearTimeout(t)
  }, [i, n])

  const t = TESTIMONIALS[i]
  return (
    <section>
      <div className="wrap slider rev">
        <div className="title">
          <span className="pill">TESTIMONIALS</span>
          <h2>Student Success Stories</h2>
        </div>
        <div className="tcard" aria-live="polite">
          <div className="stars">★★★★★</div>
          <q>“{t.text}”</q>
          <div className="who">
            <Avatar name={t.name} initials={t.initials} src={t.img || PHOTOS[t.name]} />
            <div><b>{t.name}</b><small>{t.role}</small></div>
          </div>
        </div>
        <div className="ctrl">
          <button className="a" aria-label="Previous" onClick={() => go(i - 1)}>‹</button>
          <div className="dots">
            {TESTIMONIALS.map((_, k) => <i key={k} className={k === i ? 'on' : ''} />)}
          </div>
          <button className="a" aria-label="Next" onClick={() => go(i + 1)}>›</button>
        </div>
      </div>
    </section>
  )
}


