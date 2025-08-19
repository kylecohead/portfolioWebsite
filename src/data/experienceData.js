// experienceData.js - User-specific experience data

export const experienceData = {
    'author': [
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
    ],

    'user1': [
        {
            company: 'Ocean Basket',
            logo: '',
            role: 'Line Cook',
            period: 'June 2023 - Present',
            bullets: [
                'Prepared seafood dishes in fast-paced kitchen environment.',
                'Maintained food safety standards and kitchen cleanliness.',
                'Skills attained include food prep, teamwork, and time management.'
            ]
        },
        {
            company: 'Local Catering Co.',
            logo: '',
            role: 'Catering Assistant',
            period: 'Jan - May 2023',
            bullets: [
                'Assisted with large event catering and food service.',
                'Learned menu planning and food cost management.',
                'Skills attained include event management and customer service.'
            ]
        }
    ],

    'user2': [
        {
            company: 'Art Gallery Durban',
            logo: '',
            role: 'Gallery Assistant',
            period: 'Mar 2024 - Present',
            bullets: [
                'Assist visitors and provide information about exhibitions.',
                'Help with exhibition setup and artwork handling.',
                'Skills attained include customer service and art curation.'
            ]
        },
        {
            company: 'Creative Workshops Studio',
            logo: '',
            role: 'Pottery Instructor',
            period: 'July 2023 - Feb 2024',
            bullets: [
                'Taught pottery classes to children and adults.',
                'Managed kiln firing and clay preparation.',
                'Skills attained include teaching, pottery techniques, and studio management.'
            ]
        }
    ]
};

// Get experience data for a specific user
export const getUserExperience = (username) => {
    // If no username provided, return author's experience (for when no one is logged in)
    if (!username) {
        return experienceData['author'];
    }

    // Return user's experience or author's as fallback
    return experienceData[username] || experienceData['author'];
};

