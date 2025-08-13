import './Additional.css'
import { useEffect, useRef, useState } from 'react'

function Additional() {
  const tabs = [
    { key: 'projects', label: 'Projects' },
    { key: 'awards', label: 'Awards' },
    { key: 'extracurricular', label: 'Extra Curricula' },
    { key: 'certifications', label: 'Certifications' },
  ]

  const projects = [
    {
      title: 'Portfolio Website',
      image: '/web.png',
      docUrl: '/webDev1.pdf',
      docLabel: 'Project Spec',
      blurb:
        'This website! A React + Vite SPA which includes log-in and log-out functionality, blog posts, and various information sections.',
    },
    {
      title: 'Smart Prepaid Energy Controller',
      image: '/controller.png',
      docUrl: '/controllerFinal.pdf',
      docLabel: 'Project Report',
      blurb:
        'A system that enables accurate energy monitoring and load regulation with prepaid metering, RFID auth, OLED display, keypad input, and SD backup.',
    },
  ]

  const awards = [
    'Dean’s List (LIU) 4.0 GPA',
    'Cum Laude (SU) first and second year',
  ]

  const extracurricular = [
    'filler'
  ]

  const certifications = [
    'First Aid & CPR',
    'filler'
  ]

  const [activeIdx, setActiveIdx] = useState(0)
  const goTo = (i) => setActiveIdx(i)

  // Float-in animations similar to other sections
  const sectionRef = useRef(null)
  useEffect(() => {
    const root = sectionRef.current
    if (!root) return

    const variants = ['float-left','float-right','float-up','float-down','float-scale','float-tilt']
    const targets = Array.from(root.querySelectorAll(
      activeIdx === 0 ? '.add-grid .add-card' : '.add-list li'
    ))

    targets.forEach((el, i) => {
      // reset from previous tab
      el.classList.remove('animate', ...variants)
      // base float class
      el.classList.add('add-float')
      // give each element a variant
      const v = variants[i % variants.length]
      el.classList.add(v)
    })

    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('animate')
            obs.unobserve(e.target)
          }
        })
      },
      { root: null, threshold: 0.15 }
    )

    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [activeIdx])

  return (
  <section ref={sectionRef} className={`additional-section tab-${activeIdx}`}>
      <div className="add-topbar">
        {tabs.map((t, i) => (
          <h2
            key={t.key}
            className={`edu-hero-title ${activeIdx === i ? 'active' : 'inactive'}`}
            onClick={() => goTo(i)}
          >
            <span className="edu-hero-outline" aria-hidden="true">{t.label}</span>
            <span className="edu-hero-fill">{t.label}</span>
          </h2>
        ))}
      </div>
      <main className="add-content">
        {activeIdx === 0 && (
          <div className="add-grid">
            {projects.map((p, i) => (
              <article className="add-card" key={i}>
                {p.image && (
                  <img className="add-thumb" src={p.image} alt={`${p.title} image`} />
                )}
                <h3>{p.title}</h3>
                <p>{p.blurb}</p>
                {p.docUrl && (
                    <div className="add-actions">
                      <a className="add-doc-link" href={p.docUrl} target="_blank" rel="noopener noreferrer">
                        {p.docLabel ?? p.linkLabel ?? p.buttonText ?? 'Open'}
                      </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
        {activeIdx === 1 && (
          <ul className="add-list">
            {awards.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        )}
        {activeIdx === 2 && (
          <ul className="add-list">
            {extracurricular.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        )}
        {activeIdx === 3 && (
          <ul className="add-list">
            {certifications.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        )}
      </main>
    </section>
  )
}

export default Additional

