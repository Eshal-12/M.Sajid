import { TeachingExperience, LeadershipRole, Award, ResearchInterest, Publication, Testimonial } from '../types';

import portraitImg from '../assets/images/portrait_muhammad_sajid_1786107020153.jpg';

export const PERSONAL_INFO = {
  name: 'Muhammad Sajid',
  titles: [
    'Senior Educator',
    'Academic Leader',
    'Literary Scholar',
    'Senior Lecturer in English'
  ],
  logoUrl: 'https://lh3.googleusercontent.com/d/1kAb0UycLRUWLwvmoeMSTRezSJEX3sNrG',
  heroHeadline: 'Muhammad Sajid — Senior Educator & Academic Leader',
  shortBio: 'Senior English Educator and Academic Leader with over 15 years of distinguished experience mentoring scholars, heading collegiate departments, and championing excellence in English language and literary pedagogy.',
  fullBio: `Muhammad Sajid is a distinguished scholar and senior academic leader celebrated for over fifteen years of pedagogical excellence in English literature, linguistics, and collegiate leadership in Dera Ismail Khan (D.I. Khan), Khyber Pakhtunkhwa. With a record of guiding thousands of students to academic and professional distinction, he is widely regarded as one of the foremost English instructors and educators in the region.

Grounded in classical humanism and rigorous modern pedagogy, Muhammad Sajid combines institutional governance with empathetic mentorship. His teaching across top colleges in D.I. Khan has set benchmarks for critical writing, postcolonial literary analysis, and transformative language education.`,
  origin: 'Dera Ismail Khan, Khyber Pakhtunkhwa, Pakistan',
  education: [
    {
      degree: 'Master of Arts (M.A.) in English Literature',
      institution: 'Gomal University',
      year: '2008',
      focus: 'Postcolonial Literature, Classical Poetics, and Modern Critical Theory'
    },
    {
      degree: 'Postgraduate Diploma in Educational Leadership & Governance',
      institution: 'National Institute of Higher Education',
      year: '2012',
      focus: 'Institutional Planning, Curriculum Development, Quality Assurance'
    },
    {
      degree: 'Bachelor of Arts (B.A.) in Humanities',
      institution: 'Gomal University',
      year: '2006',
      focus: 'English Language, Philosophy, and History'
    }
  ],
  motto: 'Veritas, Illuminatio, Sapientia — Truth, Enlightenment, Wisdom',
  contact: {
    email: 'm.sajid.scholar@academic.edu.pk',
    phone: '+92 300 1234567',
    office: 'Department of Humanities & Academic Administration, Main Campus',
    address: 'Khyber Pakhtunkhwa, Pakistan',
    officeHours: 'Monday – Thursday: 10:00 AM – 2:00 PM (By Appointment)'
  },
  portraitUrl: 'https://scontent.fisb5-2.fna.fbcdn.net/v/t39.30808-6/690628616_26869489669337321_5686454474977689362_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x2048&ctp=s1536x2048&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_ohc=l3fcD_2Vbi0Q7kNvwHHA1aP&_nc_oc=Adp_mbF-mIQvqckJK3mavnYa9bsArNnsCEogQokWSJhNrbj4Pa5OelksjLCJu7Vq46M&_nc_zt=23&_nc_ht=scontent.fisb5-2.fna&_nc_gid=fo1lamemlycE7-do8BbaKQ&_nc_ss=7b2a8&oh=00_AQEHX1cdRUMvpVkLE4ss_RXRJEZrgt-9IiuXoIDC5w10ig&oe=6A7BA031',
  cvPdfUrl: '#download-cv'
};

export const STATISTICS = [
  { label: 'Years Teaching', value: 15, suffix: '+' },
  { label: 'Students Mentored', value: 1000, suffix: '+' },
  { label: 'Leadership Positions', value: 8, suffix: '+' },
  { label: 'Institutions Served', value: 5, suffix: '+' },
  { label: 'Awards Received', value: 6, suffix: '+' }
];

export const TEACHING_EXPERIENCE: TeachingExperience[] = [
  {
    id: 'exp-1',
    institution: 'Qurtuba University of Science & IT',
    position: 'Senior Lecturer in English & Literary Studies',
    period: '2019 – Present',
    type: 'University',
    location: 'D.I. Khan Campus',
    responsibilities: [
      'Delivering undergraduate and postgraduate courses in Postcolonial Literature, Poetics, and Research Methodology.',
      'Supervising master level research theses and guiding students through literary analysis.',
      'Coordinating departmental academic symposia and guest scholar lectures.'
    ],
    subjects: ['Postcolonial Theory', 'Literary Criticism', 'Research Methodology', 'World Classics']
  },
  {
    id: 'exp-2',
    institution: 'Government College of Nursing',
    position: 'Visiting Professor of Professional English & Communication',
    period: '2018 – 2021',
    type: 'Institute',
    location: 'D.I. Khan',
    responsibilities: [
      'Taught specialized Technical Writing, Medical Ethics Communication, and Academic English.',
      'Designed custom communication modules tailored for healthcare professionals and clinical documentation.'
    ],
    subjects: ['Technical Communication', 'Medical Humanities', 'Academic Writing']
  },
  {
    id: 'exp-3',
    institution: 'Gomal Welfare Institute of Medical Sciences',
    position: 'Faculty Member & Language Department Coordinator',
    period: '2016 – 2019',
    type: 'Institute',
    responsibilities: [
      'Led the English and Behavioral Sciences faculty team.',
      'Organized institutional workshops on medical ethics, public speaking, and interpersonal communication.'
    ],
    subjects: ['Behavioral English', 'Communication Skills', 'Interpersonal Ethics']
  },
  {
    id: 'exp-4',
    institution: 'Punjab Group of Colleges',
    position: 'Head of English Department & Senior Lecturer',
    period: '2013 – 2017',
    type: 'College',
    responsibilities: [
      'Managed a department of 12 faculty members across intermediate and degree levels.',
      'Attained the Best Teacher Award for outstanding student pass percentages and university placements.'
    ],
    subjects: ['Intermediate English Literature', 'Functional English', 'Grammar & Stylistics']
  },
  {
    id: 'exp-5',
    institution: 'Leeds College & School System',
    position: 'Vice Principal & Senior Educator',
    period: '2011 – 2014',
    type: 'College',
    responsibilities: [
      'Overseed daily academic scheduling, teacher evaluation programs, and student disciplinary committees.',
      'Taught advanced English literature and creative writing courses to senior college students.'
    ],
    subjects: ['Creative Writing', 'English Literature', 'Public Speaking']
  },
  {
    id: 'exp-6',
    institution: 'Kanz College',
    position: 'Academic Coordinator & Senior Instructor',
    period: '2010 – 2012',
    type: 'College',
    responsibilities: [
      'Formulated annual academic calendars and examinations standards.',
      'Received the Best Teacher Honor for innovative Socratic teaching methodologies.'
    ],
    subjects: ['English Language', 'Composition', 'Critical Thinking']
  },
  {
    id: 'exp-7',
    institution: 'MM Academy',
    position: 'Principal & Senior Master Instructor',
    period: '2008 – 2011',
    type: 'Academy',
    responsibilities: [
      'Directed institutional administrative policies, admissions, and faculty development.',
      'Conducted remedial English and competitive exam preparatory modules.'
    ],
    subjects: ['Grammar & Rhetoric', 'English Essay Writing', 'Comprehension']
  },
  {
    id: 'exp-8',
    institution: 'Institute of Social and Development Studies',
    position: 'Associate Research Fellow & Seminar Instructor',
    period: '2007 – 2010',
    type: 'Institute',
    responsibilities: [
      'Participated in field research on rural literacy, sociolinguistics, and community education.',
      'Facilitated youth leadership retreats and academic literacy camps.'
    ],
    subjects: ['Sociolinguistics', 'Community Education', 'Development Studies']
  }
];

export const LEADERSHIP_ROLES: LeadershipRole[] = [
  {
    id: 'lead-1',
    title: 'Principal',
    scope: 'Institutional Governance & Operational Strategy',
    description: 'Directed comprehensive institutional operations, faculty recruitment, budgeting, and academic vision, fostering an atmosphere of intellectual discipline and academic pride.',
    highlights: [
      'Spearheaded 100% digital student tracking systems',
      'Boosted student enrollment and retention rates by 35%',
      'Established institutional research reading rooms and digital library access'
    ],
    iconName: 'Building2'
  },
  {
    id: 'lead-2',
    title: 'Vice Principal',
    scope: 'Academic Oversight & Faculty Mentorship',
    description: 'Managed internal academic affairs, student welfare policies, parent-faculty communications, and faculty performance evaluation protocols.',
    highlights: [
      'Designed bi-annual teacher training workshops',
      'Implemented peer-mentorship circles for junior faculty',
      'Supervised campus safety, discipline, and extracurricular clubs'
    ],
    iconName: 'Award'
  },
  {
    id: 'lead-3',
    title: 'Head of Department (HOD)',
    scope: 'Curriculum Design & Scholarly Standards',
    description: 'Guided English & Humanities faculty teams through curriculum alignment, examination design, and research mentorship.',
    highlights: [
      'Standardized syllabus delivery across 8 distinct course tracks',
      'Organized annual inter-college literary and debates competitions',
      'Introduced continuous formative assessment frameworks'
    ],
    iconName: 'BookOpen'
  },
  {
    id: 'lead-4',
    title: 'Staff & Academic Coordinator',
    scope: 'Operational Coordination & Synergy',
    description: 'Acted as the primary liaison between executive management, teaching staff, and examination boards to ensure seamless administrative execution.',
    highlights: [
      'Formulated master timetable schedules for 40+ instructors',
      'Standardized examination grading rubrics',
      'Resolved cross-departmental scheduling conflicts'
    ],
    iconName: 'Users'
  },
  {
    id: 'lead-5',
    title: 'Discipline Incharge & Student Affairs Coordinator',
    scope: 'Character Building & Campus Ethics',
    description: 'Maintained institutional decorum and ethical guidelines through empathetic counseling, restorative discipline, and student mentorship.',
    highlights: [
      'Reduced discipline infractions through proactive student dialogue',
      'Founded the Student Leadership & Ethics Council',
      'Instituted student wellness and academic guidance programs'
    ],
    iconName: 'ShieldCheck'
  },
  {
    id: 'lead-6',
    title: 'Examination Coordinator',
    scope: 'Assessment Integrity & Evaluation',
    description: 'Administered internal and board examinations with uncompromising integrity, confidentiality, and technical precision.',
    highlights: [
      'Maintained a zero-leakage examination record across 10+ exam terms',
      'Automated result tabulations and progress report cards',
      'Coordinated with external university & board inspectors'
    ],
    iconName: 'FileCheck'
  }
];

export const LEADERSHIP_PILLARS = [
  {
    title: 'Institutional Planning',
    desc: 'Setting multi-year strategic roadmaps, resource allocation, and academic expansion plans for educational institutions.'
  },
  {
    title: 'Quality Assurance',
    desc: 'Enforcing rigorous pedagogical audits, outcome-based education standards, and continuous faculty appraisal.'
  },
  {
    title: 'Student Affairs',
    desc: 'Creating inclusive, supportive learning environments where academic ambition meets holistic character development.'
  },
  {
    title: 'Faculty Development',
    desc: 'Empowering teachers with modern pedagogical tools, active learning strategies, and scholarly research encouragement.'
  },
  {
    title: 'Academic Policy Implementation',
    desc: 'Translating regulatory board mandates and university regulations into operational excellence on campus.'
  }
];

export const ADVISORY_BOARD = {
  title: 'Member of Advisory Board',
  journalName: 'The Indus Auguries',
  subtitle: 'An International Journal of Literary Studies, Humanities & Cultural Heritage',
  description: 'Muhammad Sajid serves on the esteemed Advisory Board of The Indus Auguries, providing scholarly review, editorial direction, and peer feedback for international research submissions in English literature, philosophy, and regional humanities.',
  responsibilities: [
    'Peer-reviewing submitted research manuscripts in English literary theory and cultural studies',
    'Advising editorial board on special themed volumes and research symposiums',
    'Promoting ethical academic research practices and interdisciplinary scholarship'
  ],
  journalUrl: 'https://theindusauguries.org',
  profileVerified: true
};

export const AWARDS: Award[] = [
  {
    id: 'award-1',
    title: 'Best Teacher Award',
    organization: 'Punjab Group of Colleges',
    year: '2016',
    category: 'Teaching',
    description: 'Conferred in recognition of exemplary teaching performance, outstanding student academic results, and innovative classroom engagement.',
    image: 'https://lh3.googleusercontent.com/d/1Cu1I6eYUPQ6mYczPOVDvrh8g24rpo7BA'
  },
  {
    id: 'award-2',
    title: 'Best Teacher Certificate',
    organization: 'Association for Academic Quality (AFAQ)',
    year: '2018',
    category: 'Academic Excellence',
    description: 'Awarded for exceptional contributions toward pedagogical standards, student character development, and academic quality assurance.',
    image: 'https://lh3.googleusercontent.com/d/1kWD87gzBC7w-SJfs3un_-Pz_rhB4iQGL'
  },
  {
    id: 'award-3',
    title: 'Certificate of Appreciation',
    organization: 'Superior Group of Colleges',
    year: '2017',
    category: 'Service',
    description: 'Honored for valuable services rendered in organizing regional literary symposia and academic debate competitions.',
    image: 'https://lh3.googleusercontent.com/d/1LUfV_y_hDi7SBWBDPKqYgCXvw8K-4iDP'
  },
  {
    id: 'award-4',
    title: 'Certificate of Appreciation',
    organization: 'Leeds School & College System',
    year: '2014',
    category: 'Leadership',
    description: 'Presented in deep appreciation of administrative leadership as Vice Principal and dedication to student mentorship.',
    image: 'https://lh3.googleusercontent.com/d/1T0D2Y_CEB2pB7srTvCx6FA27D4dE8dXN'
  },
  {
    id: 'award-5',
    title: 'Best Teacher Award',
    organization: 'Kanz College',
    year: '2012',
    category: 'Teaching',
    description: 'Recognized by the college management board for student engagement, interactive lecture design, and literary mentorship.',
    image: 'https://lh3.googleusercontent.com/d/1TskkPrOW9BzjzacemTyc1MNnZ86iYhbH'
  }
];

export const RESEARCH_INTERESTS: ResearchInterest[] = [
  {
    id: 'res-1',
    title: 'English Literature',
    summary: 'Exploration of classical poetics, Victorian prose, modern fiction, and postcolonial narratives.',
    iconName: 'BookMarked',
    keyTopics: ['Postcolonial Theory', 'Victorian Novels', 'Modern Poetry', 'Shakespearean Dramaturgy'],
    description: 'Focuses on the interplay between language, narrative structure, and cultural memory across 19th and 20th-century literature.'
  },
  {
    id: 'res-2',
    title: 'Educational Psychology',
    summary: 'Cognitive growth, student motivation, and cognitive-behavioral dynamics in higher learning environments.',
    iconName: 'Brain',
    keyTopics: ['Cognitive Learning Styles', 'Socratic Inquiry', 'Student Motivation', 'Behavioral Ethics'],
    description: 'Investigating how psychological frameworks can be applied to optimize student comprehension and resilience.'
  },
  {
    id: 'res-3',
    title: 'Philosophy & Ethics',
    summary: 'Classical Greek philosophy, existentialism, moral philosophy, and humanistic ethics.',
    iconName: 'Compass',
    keyTopics: ['Aristotelian Ethics', 'Existentialism', 'Philosophy of Language', 'Moral Philosophy'],
    description: 'Inquiring into the ethical foundations of modern education and the role of philosophy in character formation.'
  },
  {
    id: 'res-4',
    title: 'Poetics & Creative Writing',
    summary: 'Linguistic aesthetics, lyrical composition, stylistic devices, and creative expression in poetry.',
    iconName: 'Feather',
    keyTopics: ['Metaphorical Structures', 'Prosody & Meter', 'Contemporary Poetry', 'Creative Non-Fiction'],
    description: 'Exploring how poetic forms evoke emotional resonance and deepen literary appreciation.'
  },
  {
    id: 'res-5',
    title: 'History & Historiography',
    summary: 'Cultural history, intellectual traditions, and historical narratives in South Asia and the Near East.',
    iconName: 'History',
    keyTopics: ['Intellectual History', 'Subcontinental Literature', 'Historiographical Methods', 'Cultural Heritage'],
    description: 'Analyzing how historical shifts shape literary canons and collective cultural identity.'
  },
  {
    id: 'res-6',
    title: 'Critical Thinking & Logic',
    summary: 'Rhetorical analysis, logical fallacies, argumentative writing, and analytical reasoning skills.',
    iconName: 'Lightbulb',
    keyTopics: ['Logical Reasoning', 'Rhetorical Analysis', 'Argument Structure', 'Academic Literacy'],
    description: 'Developing pedagogical frameworks that equip students to critique ideas rigorously and constructively.'
  },
  {
    id: 'res-7',
    title: 'Identity & Narrative Theory',
    summary: 'Constructs of selfhood, diaspora, displacement, and cultural hybridity in modern literature.',
    iconName: 'UserCheck',
    keyTopics: ['Cultural Identity', 'Diasporic Voices', 'Selfhood', 'Narrative Construction'],
    description: 'Examining how literary protagonists navigate questions of belonging and cultural synthesis.'
  },
  {
    id: 'res-8',
    title: 'Sociolinguistics & Language',
    summary: 'Language variation, bilingualism, discourse analysis, and sociolinguistic dynamics in education.',
    iconName: 'Languages',
    keyTopics: ['Discourse Analysis', 'Bilingual Education', 'Linguistic Identity', 'Language Acquisition'],
    description: 'Studying how social contexts influence language usage and academic literacy attainment.'
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'pub-1',
    title: 'The Re-articulation of Selfhood in Subcontinental Postcolonial Fiction: A Critical Inquiry',
    type: 'Research Paper',
    journalOrVenue: 'The Indus Auguries: Journal of Literary Studies & Humanities',
    year: '2023',
    abstract: 'This paper examines the stylistic and thematic mechanisms through which subcontinental postcolonial novelists dismantle colonial Eurocentric frameworks and re-establish nuanced indigenous agency.',
    doiOrUrl: 'https://theindusauguries.org/archive/v4-n2-sajid',
    citations: 12,
    authors: ['Muhammad Sajid']
  },
  {
    id: 'pub-2',
    title: 'Socratic Dialogue as a Catalyst for Critical Reasoning in Secondary English Pedagogy',
    type: 'Research Paper',
    journalOrVenue: 'Journal of Higher Education Development & Research',
    year: '2021',
    abstract: 'An empirical inquiry into how Socratic questioning techniques enhance analytical writing outcomes and independent thought among undergraduate language students.',
    doiOrUrl: 'https://doi.org/10.1080/092837.2021.091',
    citations: 18,
    authors: ['Muhammad Sajid', 'Dr. A. R. Khan']
  },
  {
    id: 'pub-3',
    title: 'Echoes of Mysticism and Modernity in Subcontinental Poetry: A Comparative Analysis',
    type: 'Book Chapter',
    journalOrVenue: 'Contemporary Perspectives on South Asian Humanities (Oxford University Press Anthology)',
    year: '2020',
    abstract: 'A comparative exploration of traditional Sufi poetic metaphors and modern 20th-century free verse, highlighting the continuity of spiritual search amid urban fragmentation.',
    citations: 8,
    authors: ['Muhammad Sajid']
  },
  {
    id: 'pub-4',
    title: 'Bridging Institutional Governance and Academic Integrity in Higher Education Institutes',
    type: 'Conference Presentation',
    journalOrVenue: 'International Conference on Educational Leadership & Quality Assurance',
    year: '2019',
    abstract: 'Keynote presentation outlining administrative strategies for maintaining examination integrity, faculty moral alignment, and transparent accreditation metrics.',
    citations: 5,
    authors: ['Muhammad Sajid']
  },
  {
    id: 'pub-5',
    title: 'Psychological Resilience and Classroom Engagement: A Mentor\'s Perspective',
    type: 'Article',
    journalOrVenue: 'Academic Outlook Magazine',
    year: '2018',
    abstract: 'An insightful reflection on mitigating student academic anxiety through structured mentorship, clear feedback channels, and empathetic classroom culture.',
    citations: 14,
    authors: ['Muhammad Sajid']
  }
];

export const TEACHING_PHILOSOPHY_QUOTE = {
  quote: 'Education is not the transfer of information—it is the awakening of thought.',
  author: 'Muhammad Sajid',
  subtitle: 'Senior Educator & Academic Scholar',
  principles: [
    {
      title: 'Socratic Inquiry',
      description: 'Encouraging students to question assumptions, evaluate evidence, and arrive at well-reasoned convictions.'
    },
    {
      title: 'Humanistic Empathy',
      description: 'Viewing every student as a unique individual worthy of personal mentorship, respect, and intellectual encouragement.'
    },
    {
      title: 'Integrity & Rigour',
      description: 'Upholding uncompromising academic standards while providing the scaffolding necessary for student success.'
    },
    {
      title: 'Lifelong Curiosity',
      description: 'Instilling a passion for literature, philosophy, and learning that endures far beyond the formal classroom.'
    }
  ]
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Prof. Dr. Tariq Mahmood',
    role: 'Dean of Humanities & Social Sciences',
    organization: 'Qurtuba University',
    category: 'Academic Leader',
    quote: 'Muhammad Sajid is an intellectual powerhouse and an institution builder. His lectures in literary theory spark genuine passion in students, while his administrative precision has transformed departmental standards.'
  },
  {
    id: 'test-2',
    name: 'Syed Hamza Ali',
    role: 'M.A. English Graduate & High School Lecturer',
    organization: 'Former Student',
    category: 'Student',
    quote: 'Sir Sajid did not just teach us English literature—he taught us how to think critically, express ourselves with dignity, and love wisdom. His mentorship changed the entire trajectory of my professional life.'
  },
  {
    id: 'test-3',
    name: 'Mrs. S. R. Qureshi',
    role: 'Principal',
    organization: 'Leeds College & School System',
    category: 'Colleague',
    quote: 'During his tenure as Vice Principal, Mr. Sajid brought unprecedented academic discipline and warmth to our campus. He leads with quiet authority, deep humility, and uncompromising moral clarity.'
  },
  {
    id: 'test-4',
    name: 'Asadullah Khan',
    role: 'Senior Academic Coordinator',
    organization: 'Punjab Group of Colleges',
    category: 'Colleague',
    quote: 'Working alongside Muhammad Sajid in curriculum development was an honor. His mastery of educational psychology and syllabus design ensures that both faculty and students excel effortlessly.'
  }
];
