import './Additional.css'
import { useEffect, useRef, useState } from 'react'

function Additional() {
  const tabs = [
    { key: 'projects', label: 'Projects' },
    { key: 'awards', label: 'Awards' },
    { key: 'certifications', label: 'Certifications' },
  ]

  const projects = [
    {
      title: 'Portfolio Website',
      image: '/web.png',
      docUrl: '/webDev1.pdf',
      docLabel: 'Project Spec',
      blurb:
        'This website! A React + Vite SPA which includes log-in and log-out functionality, blog posts, and various information sections. Languages used include HTML, JavaScript, and CSS.',
    },
    {
      title: 'Smart Prepaid Energy Controller',
      image: '/controller.png',
      docUrl: '/controllerFinal.pdf',
      docLabel: 'Project Report',
      blurb:
        'A system that enables accurate energy monitoring, load regulation with prepaid metering, RFID auth, OLED display, keypad input, and SD backup. Languages used include C ARM assembly.',
    },
  ]

  const awards = [
    {content: 'Duke of Edinburgh President/’s Award, Bronze Standard, 2019',
      docUrl: '/duke_of_edinburgh_bronze.pdf', //need to add
      docLabel: 'Bronze Presidents Award Certificate',
    },
    {content: 'Selected for U16 South African Water Polo team, 2019',
      docUrl: '/zaPolo.pdf', //need to add
      docLabel: 'U16 Water Polo Team Certificate',
    },
    {content: 'Duke of Edinburgh President/’s Award, Gold Standard, 2020',
      docUrl: '/duke_of_edinburgh_gold.pdf', //need to add
      docLabel: 'Gold Presidents Award Certificate',
    },
    {content: 'Water Polo Colours, St. Stithians Boys College, 2021',
      docUrl: '/water_polo_colours.pdf', //need to add
      docLabel: 'Water Polo Colours Certificate',
    },
    {content: 'Academic Honours, St. Stithians Boys College, 2021',
      docUrl: '/academic_honours.pdf', //need to add
      docLabel: 'Academic Honours Certificate',
    },
    {content: 'Dean\’s List, Long Island University, 2022',
      docUrl: '/deans.pdf',
      docLabel: 'Deans List Letter',
    },
    {content: 'Cum Laude in 2023 Academic Year, Stellenbosch University, 2024',
      docUrl: '/cum_laude_2023.pdf',
      docLabel: '2024 Cum Laude Certificate', //need to add
    },
    {content: 'Cum Laude in 2024 Academic Year, Stellenbosch University, 2025',
      docUrl: '/cum_laude_2024.pdf',
      docLabel: '2025 Cum Laude Certificate', //need to add
    }
  ]

  const certifications = [
    {content: 'Lifeguarding with CPR/AED for Professional Rescuers and First Aid (expired)',
      docUrl: '/redCross.pdf',
      docLabel: 'CPR/AED Certification',
    },
    {content: 'Inland Skippers License',
      docUrl: '/skippers.pdf', //need to add
      docLabel: 'Skippers License',
    }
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
            {awards.map((a, i) => {
              const isObj = typeof a === 'object' && a !== null
              const text = isObj ? (a.content || a.text || a.title || '') : a
              const docUrl = isObj ? a.docUrl || a.url || a.href : null
              const label = isObj ? (a.docLabel || a.label || 'Open') : null
              return (
                <li key={i} className="add-list-row">
                  <span className="add-list-text">{text}</span>
                  {docUrl && (
                    <a
                      className="add-doc-mini"
                      href={docUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {label}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        )}
        {activeIdx === 2 && (
          <ul className="add-list">
            {certifications.map((c, i) => {
              const isObj = typeof c === 'object' && c !== null
              const text = isObj ? (c.content || c.text || c.title || '') : c
              const docUrl = isObj ? c.docUrl || c.url || c.href : null
              const label = isObj ? (c.docLabel || c.label || 'Open') : null
              return (
                <li key={i} className="add-list-row">
                  <span className="add-list-text">{text}</span>
                  {docUrl && (
                    <a
                      className="add-doc-mini"
                      href={docUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {label}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </main>
    </section>
  )
}

export default Additional

