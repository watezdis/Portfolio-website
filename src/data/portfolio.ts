export interface ExperienceItem {
  id: string;
  yearDisplay: string;
  organization: string;
  role: string;
  period: string;
  duration: string;
  location: string;
  category: 'teaching' | 'edtech' | 'leadership';
  categoryLabel: string;
  isCurrent?: boolean;
  summary: string;
  highlights: string[];
  link?: {
    label: string;
    url: string;
  };
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  focus: string;
}

export interface SkillGroup {
  id: string;
  domain: string;
  items: string[];
}

export interface CareerMetric {
  target: number;
  suffix: string;
  label: string;
  context: string;
}

export const PROFILE = {
  name: 'Suman Maharjan',
  headline: 'Biology Educator | Curriculum Developer | EdTech & Instructional Design',
  heroHeading: 'Making Biology Meaningful Through Education & Technology',
  location: 'Kathmandu, Nepal',
  email: 'suman.maharjan17@gmail.com',
  linkedin: 'https://www.linkedin.com/in/suman-maharjan/',
  photoUrl: '/assets/aistudio/Confident_Corporate_Professional_Portrait_255ca221.png',
  bio: 'An experienced Cambridge Biology educator with over a decade of experience in teaching, curriculum development and academic leadership. I specialise in creating engaging learning experiences that connect scientific concepts with real-world applications, supported by digital tools, visual learning and innovative instructional approaches.',
} as const;

export const PHILOSOPHY = {
  title: 'Personal Philosophy',
  quote: 'There are no problems, only challenges to overcome and opportunities to grow.',
  context:
    'Guiding my approach to teaching, academic leadership, continuous professional development and problem-solving.',
} as const;

export const CAREER_METRICS: CareerMetric[] = [
  {
    target: 10,
    suffix: '+',
    label: 'Years in Biology Education',
    context: 'Cambridge 9700 & IGCSE',
  },
  {
    target: 4,
    suffix: '+',
    label: 'Years in EdTech Design',
    context: 'Digital curriculum & animations',
  },
  {
    target: 4,
    suffix: '',
    label: 'Professional Certifications',
    context: 'British Council & active learning',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'biology-subject-lead',
    yearDisplay: '2026',
    organization: 'Islington College Kathmandu',
    role: 'Biology (9700) Subject Lead',
    period: 'January 2026 – Present',
    duration: 'Current Position',
    location: 'Kathmandu, Nepal',
    category: 'leadership',
    categoryLabel: 'Academic Leadership',
    isCurrent: true,
    summary:
      'Lead the overall delivery and academic coordination of Cambridge International A Level Biology (9700), overseeing both theoretical and practical components, supporting curriculum implementation, and maintaining consistency in teaching, learning and assessment.',
    highlights: [
      'Lead the overall delivery and academic coordination of Cambridge International A Level Biology (9700), overseeing both theoretical and practical components, supporting curriculum implementation, and maintaining consistency in teaching, learning and assessment.',
      'Coordinate theoretical and practical laboratory instruction to ensure full alignment with Cambridge 9700 syllabus standards.',
      'Support faculty collaboration, curriculum pacing and consistent diagnostic assessment practices across cohorts.',
    ],
  },
  {
    id: 'islington-college',
    yearDisplay: '2026',
    organization: 'Islington College Kathmandu',
    role: 'Lecturer – AS/A Level Biology (9700)',
    period: 'Jul 2024 – Present',
    duration: '2 yrs 6 mos',
    location: 'Kathmandu, Nepal',
    category: 'teaching',
    categoryLabel: 'Teaching',
    summary:
      'Teaching Cambridge AS and A Level Biology, with an emphasis on conceptual understanding, scientific inquiry and examination readiness. Using problem-based learning and digital assessment tools to support student progress and strengthen subject mastery.',
    link: {
      label: 'MySecondTeacher',
      url: 'https://app.mysecondteacher.com',
    },
    highlights: [
      'Deliver Cambridge AS and A Level Biology lessons using inquiry-led and problem-based learning approaches.',
      'Analyse student performance data through MySecondTeacher to identify learning gaps and inform targeted instructional support.',
      'Integrate practical investigations, visual resources and examination-focused activities into classroom teaching.',
      'Provide timely online academic guidance and constructive formative feedback for international learners.',
    ],
  },
  {
    id: 'innovate-tech',
    yearDisplay: '2024',
    organization: 'Innovate Tech',
    role: 'EdTech Content Developer & Curriculum Specialist',
    period: 'Jan 2020 – Jul 2024',
    duration: '4 yrs 7 mos',
    location: 'Bāgmatī, Nepal',
    category: 'edtech',
    categoryLabel: 'EdTech',
    summary:
      'Developed digital learning resources for Cambridge IGCSE and A Level Biology, combining curriculum expertise with instructional design to create engaging and accessible educational content.',
    link: {
      label: 'MySecondTeacher',
      url: 'https://app.mysecondteacher.com',
    },
    highlights: [
      'Developed structured digital learning materials aligned with Cambridge IGCSE and AS/A Level Biology specifications.',
      'Worked closely with animation and content development teams to create engaging, curriculum-aligned digital learning modules.',
      'Built a topic- and difficulty-indexed past-paper database with structured mark scheme breakdowns to streamline student revision.',
      'Designed interactive Kahoot quizzes, study notes and practice questions to reinforce conceptual understanding.',
    ],
  },
  {
    id: 'sann-international',
    yearDisplay: '2020',
    organization: 'SANN International College',
    role: 'Programme Coordinator (Plus Two Science)',
    period: 'Feb 2018 – Feb 2020',
    duration: '2 yrs 1 mo',
    location: 'Kathmandu, Nepal',
    category: 'leadership',
    categoryLabel: 'Leadership',
    summary:
      'Coordinated academic planning, teaching schedules and quality evaluation for the Plus Two Science programme, supporting faculty alignment and student progression.',
    highlights: [
      'Coordinated annual academic calendars, examination schedules and credit-hour timetables for the Plus Two Science programme.',
      'Recruited qualified teaching staff and strengthened institutional outreach with partner schools across the Kathmandu Valley and beyond.',
      'Evaluated programme effectiveness against academic standards whilst mentoring students and advising guardians.',
    ],
  },
  {
    id: 'gyan-mandir',
    yearDisplay: '2018',
    organization: 'Gyan-Mandir Secondary English School',
    role: 'Special Education Teacher & Science Projects Supervisor',
    period: 'Oct 2017 – Oct 2018',
    duration: '1 yr 1 mo',
    location: 'Balaju, Kathmandu',
    category: 'teaching',
    categoryLabel: 'Teaching',
    summary:
      'Taught secondary science in an inclusive classroom environment, pairing clear learning objectives with visual media and supervised practical projects.',
    highlights: [
      'Communicated clear lesson, unit and project objectives adapted to support diverse learning needs.',
      'Integrated educational animations and visual presentations into science teaching to improve conceptual clarity.',
      'Supervised practical science projects and experiments to encourage curiosity and analytical thinking.',
    ],
  },
  {
    id: 'jaya-multiple',
    yearDisplay: '2018',
    organization: 'Jaya Multiple Campus',
    role: 'Lecturer',
    period: 'Jul 2016 – Jun 2018',
    duration: '2 yrs',
    location: 'Jorpati, Kathmandu',
    category: 'teaching',
    categoryLabel: 'Teaching',
    summary:
      'Delivered college-level science lectures and guided inquiry-based classroom discussions to strengthen critical thinking and practical scientific understanding.',
    highlights: [
      'Delivered structured college science lectures and facilitated discussions to sharpen critical thinking.',
      'Combined visual media and hands-on science projects to connect theoretical principles with practical inquiry.',
      'Mentored students on academic and career goals whilst maintaining regular communication with parents.',
    ],
  },
  {
    id: 'kilagal-tole',
    yearDisplay: '2016',
    organization: 'Kilagal Tole',
    role: 'Executive Member & Accountant',
    period: 'Apr 2014 – Apr 2016',
    duration: '2 yrs 1 mo',
    location: 'Kilagal, Kathmandu',
    category: 'leadership',
    categoryLabel: 'Leadership',
    summary:
      'Oversaw organisational financial administration, official documentation and stakeholder coordination for community initiatives.',
    highlights: [
      'Managed financial records and institutional documentation, ensuring accuracy and effective administrative reporting.',
      'Collaborated with executive team members and community stakeholders to coordinate special projects and events.',
      'Organised executive meetings and prepared formal agendas and supporting documentation.',
    ],
  },
  {
    id: 'kangaroo-education',
    yearDisplay: '2015',
    organization: 'Kangaroo Education Foundation',
    role: 'Counsellor',
    period: '2015',
    duration: 'Less than a year',
    location: 'Putalisadak, Kathmandu',
    category: 'leadership',
    categoryLabel: 'Leadership',
    summary:
      'Advised prospective students pursuing higher education in Australia, assessing academic readiness and overseeing application documentation.',
    highlights: [
      'Evaluated prospective students’ academic backgrounds and study goals for higher education pathways in Australia.',
      'Prepared application documentation and coordinated effectively with partner institutions.',
      'Managed institutional correspondence whilst completing ongoing professional advisory training.',
    ],
  },
  {
    id: 'balaji-consultancy',
    yearDisplay: '2014',
    organization: 'Balaji Consultancy Pvt. Ltd.',
    role: 'Data Collector & Scrutineer',
    period: 'Mar 2014 – Apr 2014',
    duration: '2 mos',
    location: 'Kathmandu, Nepal',
    category: 'leadership',
    categoryLabel: 'Leadership',
    summary:
      'Conducted structured field sampling interviews and audited research datasets to ensure accuracy and methodological integrity.',
    highlights: [
      'Conducted structured field interviews with local participants in accordance with research sampling protocols.',
      'Collaborated with survey team members and scrutinised collected datasets to ensure accuracy and completeness.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'bc-leadership',
    issuer: 'British Council',
    title: 'Leadership Development',
    focus: 'Academic team leadership, mentoring and institutional coordination.',
  },
  {
    id: 'bc-safeguarding',
    issuer: 'British Council',
    title: 'Safeguarding',
    focus: 'Student welfare, inclusive classrooms and duty of care.',
  },
  {
    id: 'bc-cpd',
    issuer: 'British Council',
    title: 'Taking Responsibility for Professional Development',
    focus: 'Reflective pedagogical practice and continuous professional growth.',
  },
  {
    id: 'active-learning',
    issuer: 'Enrichment Certification',
    title: 'Active Learning and Assessment for Learning',
    focus: 'Formative diagnostics, inquiry-led instruction and targeted feedback.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'teaching-pedagogy',
    domain: 'Teaching & Pedagogy',
    items: [
      'Cambridge IGCSE and AS/A Level Biology',
      'Student-Centred Learning',
      'Problem-Based Learning',
      'Assessment for Learning',
      'Practical and Laboratory Instruction',
    ],
  },
  {
    id: 'curriculum-edtech',
    domain: 'Curriculum & EdTech',
    items: [
      'Biology Curriculum Development',
      'Digital Learning Content Creation',
      'Instructional Design',
      'Educational Animations and Visual Learning',
      'Interactive Assessments and Learning Analytics',
    ],
  },
  {
    id: 'academic-leadership',
    domain: 'Academic Leadership',
    items: [
      'Academic Programme Coordination',
      'Curriculum Planning',
      'Faculty Coordination',
      'Student Mentoring',
      'Educational Research',
    ],
  },
];
