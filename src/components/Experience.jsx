import './Experience.css'
import { useMemo } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { getUserExperience} from '../data/experienceData.js'

function Experience() {
  const { user } = useAuth()
  const items = useMemo(() => getUserExperience(user?.username), [user?.username])
  
  return (
    <section className="experience-section">
      <header className="edu-hero">
        <h2 className="edu-hero-title">
          <span className="edu-hero-outline" aria-hidden="true">Experience & Skills</span>
          <span className="edu-hero-fill">Experience & Skills</span>
        </h2>
        <p className="edu-hero-tag">A summary of internships, job shadowing, and work 
          experience that I have completed over the last few years.</p>
        <div className="edu-hero-divider" />
      </header>
      <div className="exp-grid">
        {items.map((e, i) => (
          <article key={i} className="exp-widget" style={{ ['--i']: i }}>
            <div className="exp-widget-header">
              <div className="exp-logo" aria-hidden="true">
                {e.logo ? (
                  <img src={e.logo} alt={e.company + ' logo'} className="exp-logo-img" />
                ) : (
                  e.company.split(' ').map(w => w[0]).join('').slice(0,3)
                )}
              </div>
              <div className="exp-headings">
                <h3 className="exp-role">{e.role}</h3>
                <p className="exp-company">{e.company}</p>
                <span className="exp-period">{e.period}</span>
              </div>
            </div>
            <ul className="exp-points">
              {e.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience