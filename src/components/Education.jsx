import { useEffect, useRef, useState } from 'react'
import './Education.css'

function Education() {
  const entries = [
    {
      year: '2012-2021',
      title: 'Schooling',
      institution: 'St Stithians Boys Prep/College',
      blurb: 'Completed primary and secondary education at St Stithians Boys Prep and St Stithians Boys College, respectively, graduating matric with distinction.',
      links: [
        { label: 'Matric Transcript', url: '/Kyle-Cohead-Matric-Transcript.pdf' },
      ],
    },
    {
      year: '2022',
      title: 'BSc Data Analytics',
      institution: 'Long Island University',
      blurb: "Successfully completed my first semester at Long Island University, earning Dean's List recognition with a perfect 4.0 GPA, before deciding to continue my studies elsewhere.",
      links: [
        { label: 'LIU Transcript', url: 'Kyle-Cohead-LIU-Transcript.pdf' },
      ],
    },
    {
      year: '2023 - 2026',
      title: 'BEng E&E (Data Engineering)',
      institution: 'Stellenbosch University',
      blurb: 'Currently pursuing a BEng in Electrical & Electronic Engineering (Data Engineering stream). Achieved Cum Laude distinctions in both first and second year; third year in progress with Honours to follow.',
      links: [
        { label: 'SU Transcript', url: '/Kyle-Cohead-SU-Transcript(Sem1To5).pdf' },
      ],
    },
  ]

  const timelineRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  // reset scroll positions when education page mounts
  useEffect(() => {
    // Use rAF to ensure DOM is painted before adjusting scroll
    requestAnimationFrame(() => {
      try { window.scrollTo({ top: 0, left: 0, behavior: 'auto' }) } catch {}
      const el = timelineRef.current
      if (el) {
        try { el.scrollTo({ top: 0, left: 0, behavior: 'auto' }) } catch { el.scrollTop = 0 }
      }
    })
  }, [])

  useEffect(() => {
    const container = timelineRef.current
    if (!container) return
    const panels = Array.from(container.querySelectorAll('.edu-item'))

    // Observe which panel is most visible inside the scroll container
    const thresholds = Array.from({ length: 11 }, (_, i) => i / 10)
    const io = new IntersectionObserver(
      (list) => {
        let top = list[0]
        for (const e of list) if (e.intersectionRatio > top.intersectionRatio) top = e
        const idx = Number(top.target.getAttribute('data-idx'))
        if (!Number.isNaN(idx)) setActiveIndex(idx)
      },
      { root: container, threshold: thresholds }
    )

    panels.forEach((el) => io.observe(el))

    const onScroll = () => {
      const denom = container.scrollHeight - container.clientHeight
      const pct = denom > 0 ? Math.round((container.scrollTop / denom) * 100) : 0
      setProgress(pct)
    }
    container.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      io.disconnect()
      container.removeEventListener('scroll', onScroll)
    }
  }, [])

  const variants = ['float-left','float-right','float-up','float-down','float-scale','float-tilt']
  return (
    <section className="education-section" style={{ ['--progress']: `${progress}%` }}>
      <header className="edu-hero">
        <h2 className="edu-hero-title">
          <span className="edu-hero-outline" aria-hidden="true">Education</span>
          <span className="edu-hero-fill">Education</span>
        </h2>
        <p className="edu-hero-tag">A journey of consistent growth, curiosity, and academic distinction.</p>
        <div className="edu-hero-divider" />
      </header>
      <div className="edu-timeline" ref={timelineRef}>
        <div className="edu-line" />
        {entries.map((e, i) => {
          const variant = variants[i % variants.length]
          return (
            <article key={i} className="edu-item" data-idx={i}>
              <div className={`edu-card edu-float ${variant}`}>
                <div className="edu-card-head">
                  <span className="edu-year">{e.year}</span>
                  <h3 className="edu-title">{e.title}</h3>
                  <p className="edu-institution">{e.institution}</p>
                </div>
                <p className="edu-blurb">{e.blurb}</p>
                {e.links?.length > 0 && (
                  <div className="edu-cta">
                    {e.links.map((l, idx) => (
                      <a key={idx} className="edu-file-btn" href={l.url} target="_blank" rel="noopener noreferrer">
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Education