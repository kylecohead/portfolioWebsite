import { useEffect, useRef, useState } from 'react'
import './Education.css'

function Education() {
  const entries = [
    
    
    {
      year: '2017-2021',
      title: 'Matriculation',
      institution: 'St Stithians Boys College',
      points: [
        'Matric Aggregate: Distinction',
      ],
    },
    {
      year: '2022',
      title: 'BSc Data Analytics',
      institution: 'Long Island University',
      points: [
        '1st Year: Cum Laude Distinction',
        'Deregistered',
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
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Education