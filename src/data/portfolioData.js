import articlesData from './articles.json';

export const THEME_KEY = 'aman-portfolio-theme';

export const summaryParagraphs = [
  'Founder &amp; Full-Stack AI Software Engineer with hands-on experience building and delivering healthcare AI applications using Large Language Models (LLMs). Proficient in Python, JavaScript, React.js, Node.js, Express.js, Django, and AWS. Experienced in developing HIPAA-compliant AI solutions, integrating EHR systems using HL7 FHIR/SMART on FHIR, and deploying AI-powered clinical documentation, transcription, screening, coding, and clinical decision support systems. Experienced in delivering B2B healthcare AI and technology solutions to 100+ clients, with a strong foundation in scalable system design, REST APIs, healthcare interoperability, and end-to-end AI application development.',
];

export const technicalSkills = [
  ['Languages', 'JavaScript, Python, HTML, CSS'],
  ['Frontend Frameworks', 'React.js'],
  ['Backend Frameworks', 'Node.js, Express.js, Django, FastAPI'],
  ['Databases', 'MySQL, PostgreSQL, MongoDB, Redis'],
  ['Developer Tools', 'Git, GitHub, Docker, Postman, Jira'],
  ['Cloud', 'AWS'],
];

export const coreConcepts = [
  'REST APIs',
  'WebSockets',
  'Webhooks',
  'JWT/OAuth',
  'AI',
  'LLMs',
  'Prompt Engineering',
  'AI Agents',
  'RAG (Retrieval-Augmented Generation)',
  'NLP',
  'Responsive Design',
  'Agile/Scrum',
  'CI/CD',
  'HL7 FHIR',
  'HIPAA Compliance',
];

export const experience = [
  {
    role: 'Founder & CEO',
    org: 'Omiihealth',
    location: 'Bhubaneswar, India',
    period: 'April 2026 - Present',
    highlights: [
      'Founded and lead Omiihealth, a healthcare technology company focused on AI-powered clinical solutions, healthcare interoperability, and intelligent healthcare software.',
      'Lead the design and development of scalable healthcare platforms, AI applications, and clinical workflows using React.js, Node.js, Python, Django, FastAPI, and modern cloud technologies.',
      'Delivered AI-powered screening solutions for hospitals that conduct patient interviews, analyze presenting conditions, generate structured clinical assessments, and map clinical findings to standardized ICD-10-CM and SNOMED CT codes.',
      'Integrated AI-powered healthcare solutions, including clinical decision support, medical documentation, SOAP note generation, speech-to-text, and intelligent healthcare agents using LLMs, RAG, NLP, and AI orchestration.',
      'Integrated EHR and healthcare systems using HL7 FHIR/SMART on FHIR standards to enable secure clinical data exchange and healthcare interoperability.',
      'Delivered healthcare technology and clinical solution services to 100+ clients, supporting organizations with AI integration, healthcare software development, EHR interoperability, and digital health solutions.',
      'Participated in B2B healthcare AI talent outsourcing and technology delivery, providing specialized AI engineering and healthcare technology expertise to organizations seeking scalable clinical AI solutions.',
    ],
  },
  {
    role: 'Associate Software Engineer',
    org: 'Hale Healthcare IT Labs',
    location: 'Bhubaneswar, India',
    period: 'July 2024 - November 2025',
    highlights: [
      'Built scalable web applications using React.js, Hooks, and Context API, serving 1000+ users in healthcare domain.',
      'Designed secure backend systems and REST APIs using Node.js, Express.js, and Django REST Framework, JWT/OAuth authentication.',
      'Integrated EHR systems (OpenEMR, Epic, Oracle Health) using HL7 FHIR and SMART on FHIR standards to enable real-time clinical data exchange and interoperability.',
      'Developed AI-powered Clinical Decision Support (CDS) features using LLM integrations to assist providers with recommendations.',
      'Worked on SOAP notes transcription and generation locally using Ollama and OpenAI Whisper speech to text model.',
      'Implemented PHI de-identification and redaction using NLP libraries like spaCy for LLM input.',
      'Implemented Stripe payment gateway and Zoom API integrations for Clinical Supervision Systems.',
      'Optimized backend performance and API response time.',
      'Maintained HIPAA compliance and implemented secure role-based access control.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    org: 'Hale Healthcare IT Labs',
    location: 'Bhubaneswar, India',
    period: 'December 2023 - June 2024',
    highlights: [
      'Developed a HIPAA-compliant real-time chat application using Socket.io, enabling secure communication between patients and providers.',
      'Implemented role-based access control (RBAC) and authentication using JWT.',
      'Designed backend services with Node.js and Express.js, and integrated Redis for real-time messaging and caching.',
      'Collaborated with senior engineers to implement healthcare workflows aligned with security and compliance standards.'
    ],
  },
  {
    role: 'Data Science Intern',
    org: 'Celebal Technologies',
    location: 'Remote',
    period: 'June 2023 - August 2023',
    highlights: [
      'Performed exploratory data analysis (EDA) and feature engineering on large structured datasets using Python libraries such as Pandas and NumPy.',
      'Built and evaluated machine learning models using Scikit-learn for customer segmentation and fraud detection use cases.',
      'Implemented K-Means clustering to identify distinct customer segments, enabling targeted marketing strategies.',
      'Developed classification models (Logistic Regression, Random Forest, XGBoost) to detect fraudulent transactions, improving detection accuracy by up to 40%.',
      'Applied model evaluation techniques (cross-validation, confusion matrix, ROC-AUC) to optimize performance.',
      'Visualized insights using Matplotlib and Seaborn to support data-driven decision-making.'
    ],
  },
];

export const projects = [
  {
    title: 'AI-powered CDS application using SMART on FHIR',
    description:
      'AI-enabled Clinical Decision Support application built with SMART on FHIR workflows for interoperable EHR integration and actionable clinical insights.',
    github: 'https://github.com/amanKIIT/AI-powered-CDS-application-using-SMART-on-FHIR',
  },
  {
    title: 'RxAnalyzer - An AI-powered medical prescription summarizer',
    description:
      'Prescription intelligence tool that summarizes clinical prescriptions using AI to improve readability, medication clarity, and patient-provider communication.',
    github: 'https://github.com/amanKIIT/RxAnalyzer-An-AI-powered-medical-prescription-summary-generator',
  },
  {
    title: 'SMART on FHIR Chat Application for Clinicians, Providers and Patients',
    description:
      'Real-time SMART on FHIR chat solution enabling secure communication between clinicians, providers, and patients with context-aware healthcare workflows.',
    github: 'https://github.com/amanKIIT/SMART-on-FHIR-Chat-Application-for-Clinicians-Providers-and-Patients',
  },
  {
    title: 'Safeguarding PHI in the AI Era : SOAP Notes Transcription & Generation with OpenAI Whisper, NLP/NER, and LLMs locally.',
    description:
      'Transcribe medical audio locally using OpenAI Whisper, redact PHI from transcript text using NLP/NER, and generate a structured SOAP note (Subjective, Objective, Assessment, Plan) using a local LLM.',
    github: 'https://github.com/amankiit/SOAP-Notes-Generation-with-OpenAI-Whisper-NLP-NER-and-LLMs-locally',
  },
  {
    title: 'Crop Disease Detection System using CNN',
    description:
      'Created a CNN-based deep learning system to promote smart and precision agriculture with TensorFlow and Keras for crop disease classification.',
    github: 'https://github.com/amankiit/Crop-Disease-Detection-using-Deep-Learning',
  },
  {
    title: 'Customer Segmentation Using ML',
    description:
      'Applied clustering algorithms in Python to segment customers based on behavioral and demographic patterns.',
    github: 'https://github.com/amankiit/Customer-Segmentation',
  },
  {
    title: 'Blockchain based decentralized Voting Application',
    description:
      'Developed a decentralized voting dApp using Solidity, Truffle, Ganache, and MetaMask with a secure frontend built in JavaScript, HTML, and CSS.',
    github: 'https://github.com/amankiit/Ethereum-blockchain-based-Voting-Election-app',
  },
  {
    title: 'Sparse Data Study for Malware Detection',
    description:
      'Compared sparse data handling techniques and evaluated multiple machine learning classifiers for Android malware detection.',
    github: 'https://github.com/amankiit/Comparative-study-of-handling-sparse-dataset---Malware-Application-Detection-System',
  },
];

export const ventures = [
  {
    title: 'Omiihealth',
    label: 'Healthcare AI Startup',
    description:
      'Building at the intersection of healthcare and AI integration, with a focus on creating thoughtful technology for modern care experiences.',
    href: 'https://omiihealth.com',
    linkLabel: 'Visit Omiihealth',
  },
  {
    title: 'HL7 AI Challenge 2026',
    label: 'Healthcare Interoperability',
    description:
      'Exploring AI-driven healthcare interoperability through the HL7 AI Challenge 2026.',
    href: 'https://github.com/amankiit/HL7-AI-Challenge-2026/blob/main/safeguarding%20PHI%20in%20AI%20era.pdf',
    linkLabel: 'View on GitHub',
  },
];

export const education = [
  {
    title: 'Bachelor of Technology in Computer Science Engineering',
    meta: 'Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar | 2024',
    info: 'CGPA: 8.71 / 10',
  },
  {
    title: '12th (Intermediate)',
    meta: 'Chinmaya Vidyalaya (CBSE) | 2020',
    info: 'Percentage: 74.20%',
  },
  {
    title: '10th (Matriculation)',
    meta: 'Chinmaya Vidyalaya (CBSE) | 2018',
    info: 'Percentage: 84.83%',
  },
];

export const certifications = [
  'Web Development - Coursera',
  'Blockchain Basics and Foundation - Coursera',
  'Problem Solving (Intermediate) - HackerRank',
  'AWS Graduate - Amazon Web Services',
];

export const contacts = [
  ['LinkedIn', 'amanraj31', 'https://linkedin.com/in/amanraj31'],
  ['X', '@f_sicc', 'https://x.com/f_sicc'],
  ['GitHub', 'amanKIIT', 'https://github.com/amanKIIT'],
];

export const nav = [
  ['Home', '#home'],
  ['Summary', '#summary'],
  ['Experience', '#experience'],
  ['Ventures', '#ventures'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Contact', '#contact'],
];

export const blogPosts = Array.isArray(articlesData?.articles)
  ? articlesData.articles
  : [];
