import './Experience.css'
import { useMemo } from 'react'

const demoExperiences = [
  {
    company: 'Johannesburg Stock Exchange (JSE)',
    logo: '/JSE-logo.png',
    role: 'Job Shadowing',
    period: 'Nov 2024',
    bullets: [
      'Under Alicia Greenwood, Director of JSE Post-Trade Services & CEO of JSE Clear.',
      'Gained insight into how large-scale data is managed, maintained, and integrated at the JSE.',
      'Shadowed senior data engineers and attended their Database Administration and Data Integration Masterclass.',
      'Skills attained include SQL, data visualization, and data warehousing concepts.'
    ]
  },
  {
    company: 'Discovery Health',
    logo: '/discovery-logo.png',
    role: 'Internship',
    period: 'July 2023',
    bullets: [
      'Under Derek Willcocks, CIO of Discovery Limited South Africa.',
      'Produced a heat map relaying all registered users in South Africa.',
      'Formulated a measurement plan template to break down the organisations audience, objectives, KPI\'s, and measurable metrics.',
      'Skills attained include data analysis and visualization.'
    ]
  },
  {
    company: 'Sable International',
    logo: '/sable-logo.png',
    role: 'Internship',
    period: 'Feb – Apr 2022',
    bullets: [
      'Contacted and conducted meetings with potential clients.',
      'Researched signed student-athlete University options.',
      'Communicated with coaching staff and University administration regarding student-athlete placements.',
      'Produced and created student-athlete highlight reels and promotional portfolios.',
      'Skills attained include communication, project management, and video editing.'
    ]
  },
  {
    company: 'The Wine Glass',
    logo: '/wineglass-logo.png',
    role: 'Barman',
    period: 'Jan – Mar 2024',
    bullets: [
      'Maintained wine fridge organization and inventory.',
      'Recommended wine pairings and made cocktails.',
      'Skills attained include customer service, time management, multitasking, working under pressure, physical stamina, mixology, and product knowledge.'
    ]
  },
  {
    company: 'Easy As Pi',
    logo: '/easyaspi-logo.png',
    role: 'Tutor',
    period: 'Jan 2024 – Present ',
    bullets: [
      'Tutoring grade 7-12 students in AP Mathematics, Core Mathematics, Physical Science, and Information Technology.',
      'Run new-student assessments to aid in placement with other tutors.',
      'Conduct student feedback sessions with parents.',
      'Skills attained include communication, empathy, and base STEM subject expertise.'
    ]
  },
  {
    company: 'Greenwoods Summer Camp',
    logo: '/greenwoods-logo.png',
    role: 'Water-Skiing Instructor',
    period: 'Jun – Aug 2022 ',
    bullets: [
      'Instructed campers in slalom-skiing, wake-boarding, knee-boarding, double-skiing, skurfing, and tubing.',
      'Maintained and repaired skiing equipment, and ski-boats.',
      'Lifeguarded and ensured the safety of campers during water activities.',
      'Skills attained include leadership, safety awareness, technical skills, and niche sporting ability.'
    ]
  },
  {
    company: 'St Stithians Boys College',
    logo: '/ststithians-logo.png',
    role: 'Water Polo coach',
    period: 'Jan – Mar 2022',
    bullets: [
      'Coached the U15A team.',
      'Won Gold at Grey Bloemfontein Tournament.',
      'Skills attained include leadership, teamwork, and the ability to design and implement training plans.'
    ]
  }
]

function Experience() {
  const items = useMemo(() => demoExperiences, [])
  return (
    <section className="experience-section">
      <header className="edu-hero">
        <h2 className="edu-hero-title">
          <span className="edu-hero-outline" aria-hidden="true">Experience & Skills</span>
          <span className="edu-hero-fill">Experience & Skills</span>
        </h2>
        <p className="edu-hero-tag">A summary of internships, job shadowing, and work 
          experience that I have done over the last few years.</p>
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