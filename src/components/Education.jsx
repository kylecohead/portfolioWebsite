import { useEffect, useRef, useState } from 'react'
import './Education.css'

function Education() {
  const entries = [
    {
      year: '2012-2021',
      title: 'Schooling',
      institution: 'St Stithians Boys Prep/College',
      points: ['Matric Aggregate: Distinction'],
      links: [
        { label: 'Matric Transcript', url: '/Kyle-Cohead-Matric-Transcript.pdf' },
      ],
    },
    {
      year: '2022',
      title: 'BSc Data Analytics',
      institution: 'Long Island University',
      points: ['1st Year: Cum Laude Distinction', 'Deregistered'],
      links: [
        { label: 'LIU Transcript', url: 'Kyle-Cohead-LIU-Transcript.pdf' }, // Need to add this
      ],
    },
    {
      year: '2023 - 2026',
      title: 'BEng E&E (Data Engineering)',
      institution: 'Stellenbosch University',
      points: [
        '1st Year: Cum Laude Distinction',
        '2nd Year: Cum Laude Distinction',
        '3rd Year: In progress',
        'Honours: TBC',
      ],
      links: [
        { label: '1st Year Transcript', url: '/Kyle-Cohead-SU-Year-1-Transcript.pdf' },
        { label: '2nd Year Transcript', url: '/Kyle-Cohead-SU-Year-2-Transcript.pdf' }, // Need to add this
        { label: '3rd Year Transcript', url: '/Kyle-Cohead-SU-Semester-5-Transcript.pdf' },
      ],
    },
  ]

  const timelineRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)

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

  return (
    <section className="education-section" style={{ ['--progress']: `${progress}%` }}>
      <h2>Education</h2>
      <div className="edu-timeline" ref={timelineRef}>
        <div className="edu-line" />
        {entries.map((e, i) => (
          <article key={i} className="edu-item" data-idx={i}>
            <div className="edu-card">
              <div className="edu-card-head">
                <span className="edu-year">{e.year}</span>
                <h3 className="edu-title">{e.title}</h3>
                <p className="edu-institution">{e.institution}</p>
              </div>
              <ul className="edu-points">
                {e.points.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>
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
        ))}
      </div>
    </section>
  )
}

export default Education