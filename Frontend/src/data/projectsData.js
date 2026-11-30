/**
 * Centralized project dataset for My_Portfolio.
 * Active showcase contains 5 verified projects.
 * Archive contains all remaining project entries preserved for future use.
 */

export const featuredProjects = [
  {
    id: 'podcast_app',
    title: 'Podcast Streaming Web App',
    category: 'Full Stack',
    url: 'https://podcast-orpin.vercel.app',
    repoUrl: 'https://github.com/ShandeepSugumar/Podcast.git',
    description: 'Full-stack MERN application for exploring and streaming podcasts.',
    problem: 'Listeners need a responsive, centralized interface to search, stream, and bookmark podcast episodes across categories without installing heavy desktop software.',
    features: [
      'iTunes Search API integration for podcast discovery and search',
      'In-browser continuous audio streaming player with playback controls',
      'Favorites system to bookmark and organize preferred shows',
      'Multi-language internationalization support using i18next'
    ],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Docker'],
    screenshot: null,
    allowEmbed: true
  },
  {
    id: 'brainburst',
    title: 'BrainBurst Quiz Platform',
    category: 'Full Stack',
    url: 'https://quize-game-platform-eg2y.vercel.app/',
    repoUrl: null,
    description: 'AI-assisted quiz platform with automated question generation and rate-limited APIs.',
    problem: 'Quiz platforms rely on static question banks that quickly become predictable and lack intelligent caching.',
    features: [
      'Dynamic AI question and answer generation powered by Groq LLMs',
      'Server-side rate limiting with express-rate-limit to protect backend APIs',
      'In-memory caching via node-cache to minimize duplicate API queries',
      'Containerized build and deployment pipeline using Docker and GitHub Actions'
    ],
    techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Drizzle ORM', 'Groq API', 'Docker'],
    screenshot: null,
    allowEmbed: true
  },
  {
    id: 'chatzero',
    title: 'ChatZero AI Assistant',
    category: 'Full Stack',
    url: 'https://chatzero-ai.vercel.app',
    repoUrl: null,
    description: 'Conversational AI web application with persistent session history and deep search.',
    problem: 'Web chat interfaces often lose conversational context upon reload and lack web-enhanced search modes.',
    features: [
      'User authentication system with signup, login, and localStorage session persistence',
      'Collapsible sidebar with auto-saved chat history, session reloading, and deletion',
      'Deep Search mode toggle for web-enhanced responses',
      'Real-time typing indicator and responsive dark-theme glassmorphism UI'
    ],
    techStack: ['React 19', 'React Router 7', 'Vite', 'CSS3', 'LocalStorage'],
    screenshot: null,
    allowEmbed: true
  },
  {
    id: 'feedtoread',
    title: 'FeedToRead',
    category: 'AI/ML',
    url: 'https://ai-powered-personal-news-aggregator.vercel.app/',
    repoUrl: 'https://github.com/Shandeepsugumar/AI-Powered-Personal-News-Aggregator',
    description: 'AI-powered personal news aggregator with semantic deduplication.',
    problem: 'Following many creators and blogs takes too much time.',
    features: [
      'AI summaries with direct source attribution links',
      'Semantic deduplication to merge overlapping cross-source stories',
      'Contradiction detection that displays conflicting reports separately',
      'Chunked document processing pipeline for long-form content'
    ],
    techStack: ['FastAPI', 'Python', 'Groq', 'OpenRouter', 'SQLite', 'SQLAlchemy', 'Fastembed'],
    screenshot: null,
    allowEmbed: true
  },
  {
    id: 'spotifycares',
    title: 'SpotifyCares AI Support Agent',
    category: 'AI/ML',
    url: 'https://spotifycares-support-agent-jade.vercel.app/',
    repoUrl: null,
    description: 'Support automation agent using few-shot retrieval-augmented generation.',
    problem: 'Support teams must sort and answer many customer messages.',
    features: [
      'Classifies the intent of incoming support messages',
      'Drafts replies grounded in similar past brand replies',
      'Decides to auto-handle or escalate to a human, with a reason'
    ],
    techStack: ['FastAPI', 'Python', 'Groq API', 'RAG', 'Scikit-learn', 'Pandas'],
    screenshot: null,
    allowEmbed: true
  }
];

export const archivedProjects = [
  {
    id: 'p_assetflow',
    title: 'AssetFlow',
    summary: 'Enterprise Asset & Resource Management System. Multi-tier platform with resource-allocation logic for tracking and distributing assets across teams. Led a 4-person team.',
    hrefs: [
      { href: '#', label: 'Live Demo', live: true },
      { href: '#', label: 'GitHub' }
    ],
    tags: ['React', 'Vite', 'Tailwind', 'Express', 'PostgreSQL'],
    category: 'Full Stack',
    featured: true
  },
  {
    id: 'p1',
    title: 'EASE - AI-Powered Waste Management',
    summary: 'Flutter mobile application with AI-powered waste segregation using Machine Learning and Deep Learning. Features intelligent waste classification, real-time image recognition, and smart categorization for efficient waste management.',
    hrefs: [{ href: 'https://github.com/Shandeepsugumar/EASE.git', label: 'GitHub' }],
    tags: ['Flutter', 'AI', 'ML', 'DL', 'Mobile'],
    category: 'Mobile',
    featured: true
  },
  {
    id: 'p2',
    title: 'Mobile Application for Employment Tracking',
    summary: 'Flutter app with Firebase backend for employment tracking, role-based access, and push notifications.',
    hrefs: [{ href: 'https://github.com/Shandeepsugumar/SSM_Consultancy.git', label: 'GitHub' }],
    tags: ['Flutter', 'Firebase', 'Mobile'],
    category: 'Mobile',
    featured: true
  },
  {
    id: 'p3',
    title: 'Notes & Tasks Mobile App',
    summary: 'Simple and intuitive Flutter mobile application for managing notes, tasks, and daily motivation. Features include note creation, task management, motivational quotes, and a clean user interface for productivity.',
    hrefs: [{ href: 'https://github.com/Shandeepsugumar/notes_for_Mobile_App.git', label: 'GitHub' }],
    tags: ['Flutter', 'Mobile', 'Productivity'],
    category: 'Mobile',
    featured: false
  },
  {
    id: 'p9',
    title: 'Multimodal Emotion Recognition App',
    summary: 'CNN/LSTM models for multimodal emotion classification, deployed on-device via TensorFlow Lite in a Flutter app with Firebase cloud sync. Extended into a co-authored research paper accepted at ICAECT 2026. Includes real-time emotion detection and cross-platform support.',
    hrefs: [
      { href: 'https://github.com/Shandeepsugumar/Emotional-Recognition.git', label: 'GitHub' }
    ],
    tags: ['Flutter', 'TensorFlow Lite', 'CNN', 'LSTM', 'Firebase'],
    category: 'AI-ML',
    featured: true
  },
  {
    id: 'p10',
    title: 'Enhanced Emotion Classification via Multimodal Fusion',
    summary: 'Research paper on emotion classification using multimodal fusion of physiological and vocal signals from daily-life wearables. Developed deep learning models for speech emotion recognition, heart rate-based emotion detection, and an attention-based fusion model achieving 94% accuracy.',
    hrefs: [{ href: 'https://github.com/Shandeepsugumar/Research_paper.git', label: 'GitHub' }],
    tags: ['Research', 'Deep Learning', 'Multimodal Fusion', 'Attention Mechanism', 'Python', 'TensorFlow'],
    category: 'Research',
    featured: true
  },
  {
    id: 'p4',
    title: 'Online Learning Platform',
    summary: 'Bootstrap + Node + MongoDB e-learning platform with CI/CD using Docker, Jenkins, Kubernetes.',
    hrefs: [{ href: 'https://github.com/ShandeepSugumar/online-learning-platform.git', label: 'GitHub' }],
    tags: ['Node', 'MongoDB', 'Bootstrap', 'CI/CD'],
    category: 'Full Stack',
    featured: true
  },
  {
    id: 'p11',
    title: 'Mobile Shopping System (Java + JDBC)',
    summary: 'Console app demonstrating CRUD with MySQL using pure JDBC.',
    hrefs: [{ href: 'https://github.com/ShandeepSugumar/Java-JDBC.git', label: 'GitHub' }],
    tags: ['Java', 'MySQL', 'CLI'],
    category: 'Java',
    featured: false
  },
  {
    id: 'p8',
    title: 'Ping Pong Game (JavaFX)',
    summary: 'Desktop arcade game with animation and collision detection.',
    hrefs: [{ href: 'https://github.com/ShandeepSugumar/Ping-Pong-Game-using-Java.git', label: 'GitHub' }],
    tags: ['JavaFX', 'Game'],
    category: 'Java',
    featured: true
  },
  {
    id: 'p12',
    title: 'EB Bill Calculation System',
    summary: 'Java application for calculating Electricity Board (EB) bills with HTML-based user interface and JDBC for database connectivity.',
    hrefs: [{ href: 'https://github.com/Shandeepsugumar/EB_Bill_Calculation.git', label: 'GitHub' }],
    tags: ['Java', 'JDBC', 'HTML', 'MySQL'],
    category: 'Java',
    featured: false
  },
  {
    id: 'p13',
    title: 'CI/CD for Online Learning Platform',
    summary: 'Docker images, Jenkins pipelines, and Kubernetes manifests for automated deployments.',
    hrefs: [{ href: 'https://github.com/ShandeepSugumar/online-learning-platform.git', label: 'Repository' }],
    tags: ['Docker', 'Jenkins', 'K8s'],
    category: 'Cloud-DevOps',
    featured: true
  },
  {
    id: 'p14',
    title: 'Podcast App CI/CD Pipeline',
    summary: 'Complete CI/CD pipeline implementation for Podcast streaming application using Jenkins and Docker.',
    hrefs: [{ href: 'https://podcast-orpin.vercel.app', label: 'Live Demo', live: true }],
    tags: ['Jenkins', 'Docker', 'CI/CD', 'DevOps', 'Pipeline'],
    category: 'Cloud-DevOps',
    featured: true
  }
];
