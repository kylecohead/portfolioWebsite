import { useEffect } from 'react'
import './Education.css'

function Education() {
  const entries = [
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
      year: '2017-2021',
      title: 'Matriculation',
      institution: 'St Stithians Boys College',
      points: [
        'Matric Aggregate: Distinction',
      ],
    },
  ]

  useEffect(() => {
    const items = document.querySelectorAll('.edu-item')
    const observer = new IntersectionObserver(
      (entriesObs) => {
        entriesObs.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 }
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="education-section">
      <h2>Education</h2>
      <div className="edu-timeline">
        <div className="edu-line" />
        {entries.map((e, i) => (
          <article key={i} className="edu-item">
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