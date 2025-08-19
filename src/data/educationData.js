// educationData.js - User specific education data

export const educationData = {
  'author': [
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
  ],
  
  'user1': [
    {
      year: '2016-2020',
      title: 'High School Diploma',
      institution: 'Cape Town High School',
      blurb: 'Completed secondary education with focus on hospitality and business studies.',
      links: [],
    },
    {
      year: '2021-2023',
      title: 'Diploma in Culinary Arts',
      institution: 'Culinary Arts Academy',
      blurb: 'Specialized in international cuisine and restaurant management. Graduated with distinction.',
      links: [],
    },
  ],
  
  'user2': [
    {
      year: '2017-2021',
      title: 'High School Certificate',
      institution: 'Durban Arts Academy',
      blurb: 'Focused on visual arts, music, and creative writing. Active in school drama productions.',
      links: [],
    },
    {
      year: '2022-2024',
      title: 'BA Fine Arts',
      institution: 'University of KwaZulu-Natal',
      blurb: 'Currently pursuing a Bachelor of Fine Arts with specialization in ceramics and sculpture.',
      links: [],
    },
  ],
};

// Get education data for specific user
export const getUserEducation = (username) => {
  // If no username provided, return authors education (for when no one is logged in)
  if (!username) {
    return educationData['author'];
  }
  
  // Return user's education or author's as fallback
  return educationData[username] || educationData['author'];
};
