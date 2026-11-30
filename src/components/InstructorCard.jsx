import Img from './Img.jsx'

const ICONS = {
  twitter: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  ),
}

export default function InstructorCard({ person, open, onToggle }) {
  const links = [
    { key: 'twitter', label: 'Twitter', href: person.twitter },
    { key: 'email', label: 'Email', href: `mailto:${person.email}` },
    { key: 'github', label: 'GitHub', href: person.github },
  ]

  return (
    <div
      className={'person' + (open ? ' open' : '')}
      style={{ background: person.bg }}
      role="button"
      tabIndex={0}
      aria-expanded={open}
      onClick={onToggle}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onToggle())}
    >
      <div className="av">
        {person.initial}
        <Img src={person.img} alt={person.name} />
      </div>
      <div className="info">
        <b>{person.name}</b>
        <small>{person.role}</small>
        <div className="more">{person.exp}</div>
        <div className="social">
          {links.map((l) => (
            <a
              key={l.key}
              href={l.href}
              aria-label={`${person.name} on ${l.label}`}
              title={l.label}
              target={l.key === 'email' ? undefined : '_blank'}
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              {ICONS[l.key]}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}