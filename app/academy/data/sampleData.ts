export type Category = {
  id: string;
  name: string;
  description: string;
};

export type Instructor = {
  id: string;
  name: string;
  title: string;
  bio: string;
  qualifications: string[];
  avatar: string;
  coursesTaught: string[];
};

export type Course = {
  slug: string;
  title: string;
  description: string;
  category: string;
  image: string;
  instructorId: string;
  duration: string;
  level: string;
  price: string;
  lessons: number;
  students: number;
  outcomes: string[];
  curriculum: string[];
  requirements: string[];
  certification: string;
};

export const categories: Category[] = [
  { id: 'ai', name: 'Artificial Intelligence', description: 'AI foundations, LLMs and intelligent systems.' },
  { id: 'prompt', name: 'Prompt Engineering', description: 'Build prompts that produce reliable AI outcomes.' },
  { id: 'software', name: 'Software Development', description: 'Full-stack development and system architecture.' },
  { id: 'web', name: 'Web Development', description: 'Modern web apps, UI and accessible design.' },
  { id: 'mobile', name: 'Mobile App Development', description: 'Native and cross-platform mobile experiences.' },
  { id: 'data', name: 'Data Analysis', description: 'Analytics, visualization and data storytelling.' },
  { id: 'security', name: 'Cybersecurity', description: 'Secure systems, networks and digital risk controls.' },
  { id: 'cloud', name: 'Cloud Computing', description: 'Cloud architectures, deployment and scalability.' },
  { id: 'digital', name: 'Digital Literacy', description: 'Professional productivity and digital fluency.' },
  { id: 'office', name: 'Microsoft Office', description: 'Power user skills for business productivity.' },
  { id: 'design', name: 'Graphic Design', description: 'Visual design, branding and digital assets.' },
  { id: 'entrepreneurship', name: 'Entrepreneurship', description: 'Business building, product strategy and growth.' },
];

export const instructors: Instructor[] = [
  {
    id: 'nura-yusuf',
    name: 'Engr. Nura Yusuf',
    title: 'Founder & Lead AI Instructor',
    bio: 'A technology leader with a passion for AI-driven transformation and career-ready education.',
    qualifications: ['MSc Computer Science', 'AI Systems Architect', 'Certified Data Professional'],
    avatar: '/NYTECH_LOGO.jpg',
    coursesTaught: ['ai-foundations', 'prompt-engineering', 'data-analysis'],
  },
  {
    id: 'kemi-ogun',
    name: 'Kemi Ogun',
    title: 'Senior Software Instructor',
    bio: 'Builds elegant full-stack applications and teaches practical engineering skills.',
    qualifications: ['BSc Software Engineering', 'Certified Scrum Master', 'React Expert'],
    avatar: '/PROGRAMMING.jpg',
    coursesTaught: ['software-engineering', 'web-development', 'mobile-development'],
  },
  {
    id: 'adebayo-omo',
    name: 'Adebayo Omo',
    title: 'Data & Analytics Instructor',
    bio: 'Helps students turn data into insights, dashboards and business value.',
    qualifications: ['Data Science Professional', 'Power BI Trainer', 'SQL Expert'],
    avatar: '/AI_HUM.jpg',
    coursesTaught: ['data-analysis', 'cloud-computing', 'cybersecurity'],
  },
];

export const courses: Course[] = [
  {
    slug: 'ai-foundations',
    title: 'Artificial Intelligence Foundations',
    description: 'Master AI concepts, machine learning workflows, and real-world automation strategies.',
    category: 'Artificial Intelligence',
    image: '/AI_HUM.jpg',
    instructorId: 'nura-yusuf',
    duration: '12 weeks',
    level: 'Intermediate',
    price: '₦120,000',
    lessons: 28,
    students: 345,
    outcomes: [
      'Design AI solutions for business problems',
      'Build and deploy intelligent workflows',
      'Use AI services with confidence',
    ],
    curriculum: [
      'AI fundamentals and data strategy',
      'Machine learning pipelines',
      'LLMs, prompt design and evaluation',
      'AI ethics and governance',
    ],
    requirements: ['Basic programming knowledge', 'Comfort with data concepts'],
    certification: 'AI Foundations Certificate',
  },
  {
    slug: 'prompt-engineering',
    title: 'Prompt Engineering for AI',
    description: 'Craft high-quality prompts for generative AI, automation, and production workflows.',
    category: 'Prompt Engineering',
    image: '/globe.svg',
    instructorId: 'nura-yusuf',
    duration: '8 weeks',
    level: 'Beginner',
    price: '₦80,000',
    lessons: 18,
    students: 410,
    outcomes: [
      'Write prompts that deliver accurate responses',
      'Apply prompt templates across use cases',
      'Reduce bias and improve reliability',
    ],
    curriculum: [
      'Prompt building blocks',
      'Context engineering and chaining',
      'Testing and debugging prompts',
      'Scaling prompts for production',
    ],
    requirements: ['Curiosity about AI', 'Basic typing and communication skills'],
    certification: 'Prompt Engineering Certificate',
  },
  {
    slug: 'software-engineering',
    title: 'Professional Software Engineering',
    description: 'Learn modern full-stack development with TypeScript, APIs, and cloud-ready architecture.',
    category: 'Software Development',
    image: '/PROGRAMMING.jpg',
    instructorId: 'kemi-ogun',
    duration: '14 weeks',
    level: 'Advanced',
    price: '₦150,000',
    lessons: 32,
    students: 280,
    outcomes: [
      'Build production-ready web applications',
      'Implement clean architecture patterns',
      'Deliver responsive, accessible user experiences',
    ],
    curriculum: [
      'TypeScript and modern frontend design',
      'API development with Node.js',
      'Testing, CI/CD and deployment',
      'Architecting scalable systems',
    ],
    requirements: ['HTML/CSS basics', 'Familiarity with JavaScript'],
    certification: 'Software Engineering Certificate',
  },
  {
    slug: 'data-analysis',
    title: 'Data Analysis and Visualization',
    description: 'Analyze data, build dashboards, and communicate insights with confidence.',
    category: 'Data Analysis',
    image: '/Revenue Model Agri-Ecosystem.png',
    instructorId: 'adebayo-omo',
    duration: '10 weeks',
    level: 'Intermediate',
    price: '₦95,000',
    lessons: 22,
    students: 320,
    outcomes: [
      'Extract insights from datasets',
      'Create interactive visualizations',
      'Present data clearly to stakeholders',
    ],
    curriculum: [
      'Data collection and cleaning',
      'Exploratory analysis',
      'Dashboard creation',
      'Storytelling with data',
    ],
    requirements: ['Excel or spreadsheet experience', 'Curiosity for numbers'],
    certification: 'Data Analysis Certificate',
  },
  {
    slug: 'cybersecurity-basics',
    title: 'Cybersecurity Fundamentals',
    description: 'Learn key security concepts, threat protection, and secure development practices.',
    category: 'Cybersecurity',
    image: '/globe.svg',
    instructorId: 'adebayo-omo',
    duration: '8 weeks',
    level: 'Beginner',
    price: '₦85,000',
    lessons: 16,
    students: 220,
    outcomes: [
      'Identify common cyber threats',
      'Follow secure design principles',
      'Apply defensive security controls',
    ],
    curriculum: [
      'Security fundamentals',
      'Network protection',
      'Application security',
      'Incident response basics',
    ],
    requirements: ['Interest in security', 'Basic computer skills'],
    certification: 'Cybersecurity Basics Certificate',
  },
];

export const featuredCourseSlugs = ['ai-foundations', 'prompt-engineering', 'software-engineering'];

export type FAQItem = {
  question: string;
  answer: string;
};

export const faqs: FAQItem[] = [
  {
    question: 'Can I enroll in multiple courses at once?',
    answer: 'Yes. Nytech AI Academy supports flexible enrollment across multiple certification tracks.',
  },
  {
    question: 'Do you provide certificates after completion?',
    answer: 'Every completed course includes an accredited certificate and a unique verification ID.',
  },
  {
    question: 'Which payment methods are available?',
    answer: 'The academy supports Paystack and Flutterwave payment flows, with local currency checkout.',
  },
  {
    question: 'Are there career support services?',
    answer: 'Students gain access to mentorship, career readiness tools, and industry-focused project coaching.',
  },
];

export type Testimonial = {
  author: string;
  role: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    author: 'Chioma Nwankwo',
    role: 'Product Manager',
    quote: 'Nytech AI Academy helped me shift into a data-driven role with real confidence and clear career outcomes.',
  },
  {
    author: 'Uche Okeke',
    role: 'Software Developer',
    quote: 'The course materials were polished, the instructors were practical, and the certificate opened doors for me.',
  },
  {
    author: 'Amina Sule',
    role: 'Entrepreneur',
    quote: 'I built a full product prototype after the Web Development and AI courses. The support was exceptional.',
  },
];

export const quizQuestions = [
  {
    id: 'q1',
    question: 'What is the core benefit of prompt engineering?',
    options: ['Faster coding performance', 'Improved AI output accuracy', 'Lowering cloud costs', 'Better graphic design'],
    answer: 'Improved AI output accuracy',
  },
  {
    id: 'q2',
    question: 'Which tool is ideal for building React-based web apps?',
    options: ['Next.js', 'Photoshop', 'Excel', 'WordPress Classic'],
    answer: 'Next.js',
  },
  {
    id: 'q3',
    question: 'What does certification verify?',
    options: ['Actual project delivery', 'Course completion and knowledge', 'Payment status', 'Customer service review'],
    answer: 'Course completion and knowledge',
  },
];

export const certificateTemplates = [
  {
    id: 'AC-2026-001',
    studentName: 'Temi Adetayo',
    courseTitle: 'Artificial Intelligence Foundations',
    completedDate: 'June 20, 2026',
    verificationNumber: 'NYT-AC-120-2026',
  },
  {
    id: 'AC-2026-002',
    studentName: 'Musa Ibrahim',
    courseTitle: 'Prompt Engineering for AI',
    completedDate: 'June 24, 2026',
    verificationNumber: 'NYT-AC-125-2026',
  },
];

export function getCourseBySlug(slug: string) {
  return courses.find((course) => course.slug === slug);
}

export function getInstructorById(id: string) {
  return instructors.find((instructor) => instructor.id === id);
}

export function getCertificateById(id: string) {
  return certificateTemplates.find((certificate) => certificate.id === id);
}
