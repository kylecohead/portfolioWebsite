// additionalData.js - User-specific additional content (projects, awards, certifications)

export const additionalData = {
    'author': {
        projects: [
            {
                title: 'Portfolio Website',
                image: '/web.png',
                docUrl: '/webDev1.pdf',
                docLabel: 'Project Spec',
                blurb: 'This website! A React + Vite SPA which includes log-in and log-out functionality, blog posts, and various information sections. Languages used include HTML, JavaScript, and CSS.',
            },
            {
                title: 'Smart Prepaid Energy Controller',
                image: '/controller.png',
                docUrl: '/controllerFinal.pdf',
                docLabel: 'Project Report',
                blurb: 'A system that enables accurate energy monitoring, load regulation with prepaid metering, RFID auth, OLED display, keypad input, and SD backup. Languages used include C ARM assembly.',
            },
        ],
        awards: [
            {
                content: 'Duke of Edinburgh President/’s Award, Bronze Standard, 2019',
                /* docUrl: '/duke_of_edinburgh_bronze.pdf', 
                docLabel: 'Bronze Presidents Award Certificate', */
            },
            {
                content: 'Selected for U16 South African Water Polo team, 2019',
                docUrl: '/cairo.pdf',
                docLabel: 'U16 Water Polo Team Certificate',
            },
            {
                content: 'Duke of Edinburgh President/’s Award, Gold Standard, 2020',
                /* docUrl: '/duke_of_edinburgh_gold.pdf', 
                docLabel: 'Gold Presidents Award Certificate', */
            },
            {
                content: 'Water Polo Colours, St. Stithians Boys College, 2021',
                /* docUrl: '/water_polo_colours.pdf', 
                docLabel: 'Water Polo Colours Certificate', */
            },
            {
                content: 'Academic Honours, St. Stithians Boys College, 2021',
                /* docUrl: '/academic_honours.pdf', 
                docLabel: 'Academic Honours Certificate', */
            },
            {
                content: 'Dean\’s List, Long Island University, 2022',
                docUrl: '/deans.pdf',
                docLabel: 'Deans List Letter',
            },
            {
                content: 'Cum Laude in 2023 Academic Year, Stellenbosch University, 2024',
                /* docUrl: '/cum_laude_2023.pdf',
                docLabel: '2024 Cum Laude Certificate', */
            },
            {
                content: 'Cum Laude in 2024 Academic Year, Stellenbosch University, 2025',
                /* docUrl: '/cum_laude_2024.pdf',
                docLabel: '2025 Cum Laude Certificate', */
            }
        ],
        certifications: [
            {
                content: 'Lifeguarding with CPR/AED for Professional Rescuers and First Aid (expired)',
                docUrl: '/redCross.pdf',
                docLabel: 'CPR/AED Certification',
            },
            {
                content: 'Inland Skippers License',
                /* docUrl: '/skippers.pdf',
                docLabel: 'Skippers License', */
            },
            {
                content: 'MATLAB Onramp',
                docUrl: '/onramp.pdf',
                docLabel: 'MATLAB Onramp Certificate',
            },
            {
                content: 'Introduction to Linear Algebra with MATLAB',
                docUrl: '/intro.pdf',
                docLabel: 'MATLAB Linear Algebra Certificate',
            },
            {
                content: 'Solving Ordinary Differential Equations with MATLAB',
                docUrl: '/ord.pdf',
                docLabel: 'MATLAB Ordinary DE\'s Certificate',
            },
            {
                content: 'Solving Non-linear Differential Equations with MATLAB',
                docUrl: '/nonlinear.pdf',
                docLabel: 'MATLAB Non-linear DE\'s Certificate',
            },

        ]
    },

    'user1': {
        projects: [
            {
                title: 'Restaurant Menu Redesign',            
                docUrl: '',
                docLabel: '',
                blurb: 'Redesigned the menu for a local restaurant, focusing on seasonal ingredients and cost optimisation.',
            },
            {
                title: 'Food Photography Portfolio',
                docUrl: '',
                docLabel: '',
                blurb: 'Created a portfolio of food photography for restaurant social media marketing.',
            },
        ],
        awards: [
            {
                content: 'Best Student Chef, Culinary Arts Academy, 2023',
            },
            {
                content: 'Provincial Cooking Competition - 2nd Place, 2022',
            },
        ],
        certifications: [
            {
                content: 'Food Safety Manager Certification, 2023',
            },
            {
                content: 'Wine and Spirits Education Level 1, 2024',
            },
        ]
    },

    'user2': {
        projects: [
            {
                title: 'Community Art Installation',
                docUrl: '',
                docLabel: '',
                blurb: 'Led a community project to create a ceramic tile mural.',
            },
            {
                title: " Pottery Workshop Series",
                docUrl: '',
                docLabel: '',
                blurb: 'Ran a 6-week pottery program for underprivileged children.',
            },
        ],
        awards: [
            {
                content: 'Outstanding Student in Fine Arts, UKZN, 2024',
            },
            {
                content: 'Community Service Award, Arts Council, 2023',
            },
        ],
        certifications: [
            {
                content: 'Kiln Operation and Safety Certification, 2023',
            },
            {
                content: 'Art Therapy Foundation Course, 2024',
            },
        ]
    }
};

// Get additional data for a specific user
export const getUserAdditional = (username) => {
    // If no username provided, return author's data (for when no one is logged in)
    if (!username) {
        return additionalData['author'];
    }

    // Return user's data or author's as fallback
    return additionalData[username] || additionalData['author'];
};
