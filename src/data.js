const certificateFiles = import.meta.glob('../certificates/*.pdf', {
  eager: true,
  query: '?url',
  import: 'default'
});

const certificateUrl = (fileName) => {
  const entry = Object.entries(certificateFiles).find(([path]) => path.endsWith(fileName));
  return entry?.[1] ?? '#';
};

export const profileImage = new URL('../assets/profile.jpeg', import.meta.url).href;
export const cvFile = new URL('../cv/abram-onthatile-mohlamonyane-CV-v20261012.pdf', import.meta.url).href;

export const projects = [
  {
    slug: 'unidigital',
    name: 'UniDigital — Digital Student Card',
    badge: 'SYSTEM',
    art: 'identity',
    summary: 'A student identity and campus-access system built to make everyday access workflows more efficient.',
    categories: ['fullstack', 'web', 'backend', 'frontend'],
    technologies: ['Spring Boot', 'MySQL', 'NFC', 'REST APIs'],
    overview: 'UniDigital is a digital student card and campus access project designed to improve how student identity and access are managed on campus.',
    role: 'I contributed to developing a practical student-access solution focused on streamlined identity validation and a clear experience for everyday campus operations.',
    developed: 'A digital identity concept supporting student profile access, verification workflows, and campus-related functionality in a more efficient format.',
    problem: 'Traditional identification and access systems can be slow and rigid when institutions need efficient digital workflows.',
    solution: 'A digital-first approach to student identity, combining a modern interface with backend support to improve access and operational consistency.',
    features: ['Student profile and identity handling', 'Campus access workflow', 'Structured backend data model', 'Secure, centralised system design'],
    process: 'Mapped core workflows, designed the system structure, and implemented digital access functionality with a focus on clarity and reliability.',
    challenge: 'Balancing practical campus access functionality with a clean, manageable system design for real-world use.',
    learned: 'I improved my understanding of backend systems, access workflows, and secure, user-friendly digital identity tools.',
    repository: 'https://github.com/SandileSibiya/Project3-UniDigital.git'
  },
  {
    slug: 'animewear',
    name: 'AnimeWear / Anime Store',
    badge: 'COMMERCE',
    art: 'store',
    summary: 'A full-stack merchandise store with product discovery, cart, account, review, and administration workflows.',
    categories: ['fullstack', 'web', 'backend', 'frontend'],
    technologies: ['React', 'Spring Boot', 'MySQL', 'REST APIs'],
    overview: 'AnimeWear is an e-commerce application for anime-themed merchandise, built to support store browsing, user interactions, and order-related operations.',
    role: 'I worked on building a full-stack shopping experience with emphasis on user-facing storefront functionality, product logic, and backend support for store operations.',
    developed: 'The store experience, including product presentation, user interaction flows, cart-related functionality, and data handling for shopping.',
    problem: 'Online stores need a clear, reliable way to present products, manage customer interactions, and support orders without a confusing experience.',
    solution: 'A practical full-stack store where customers can browse products, interact with the platform, and complete shopping tasks in a clear workflow.',
    features: ['Product listings and catalog display', 'Shopping cart and purchase flow', 'User accounts and reviews', 'Admin-ready product management'],
    process: 'Combined frontend design with backend logic so product data, user actions, and store features work together coherently.',
    challenge: 'Keeping the storefront attractive and functional while maintaining consistent flows between the UI and backend data.',
    learned: 'I strengthened my understanding of e-commerce architecture, user-flow design, and full-stack application behavior.',
    repository: 'https://github.com/AbramOnthatile/animestore.git'
  },
  {
    slug: 'hoodline',
    name: 'Hoodline E-Commerce',
    badge: 'COMMERCE',
    art: 'fashion',
    summary: 'A clothing storefront demonstrating product listings, authentication, order handling, and admin functionality.',
    categories: ['fullstack', 'web', 'backend', 'frontend'],
    technologies: ['Django REST Framework', 'React', 'Python', 'SQLite / PostgreSQL'],
    overview: 'Hoodline is a clothing e-commerce project built to demonstrate a complete storefront workflow with product listing, user access, orders, and admin functionality.',
    role: 'I worked as a developer building a practical online shopping experience with attention to user flow, product structure, and system reliability.',
    developed: 'The storefront and commerce workflow, including product browsing, order handling, and the interface structure required for an e-commerce platform.',
    problem: 'Product browsing, account access, and order management need to work together in a consistent storefront.',
    solution: 'A React storefront uses Django REST endpoints for product, account, and order workflows, with API helpers normalising data for the interface.',
    features: ['Product catalog and store layout', 'User authentication and account access', 'Order handling and admin management', 'Storefront UI and interaction flow'],
    process: 'Used a practical full-stack approach, combining frontend design and backend data handling to simulate a functioning storefront.',
    challenge: 'Keeping product and order data consistent as API responses move between the Django backend and React storefront.',
    learned: 'I developed stronger skills in full-stack commerce systems and aligning user experience with backend logic.',
    architecture: {
      frontend: 'React storefront built with Vite; separate API modules handle product, order, and admin requests.',
      backend: 'Django REST Framework apps provide account, product, and order endpoints, with token and session authentication.',
      database: 'SQLite by default; the Django settings also support PostgreSQL through the USE_POSTGRES environment setting.',
      api: 'The frontend calls the project’s Django REST API for catalog, account, and order operations. No third-party service integration is documented.'
    },
    repository: 'https://github.com/AbramOnthatile/local-clothing.git',
    demo: 'https://hoodlinelocal.netlify.app/'
  },
  {
    slug: 'pathfinder-ai',
    name: 'PathFinder AI',
    badge: 'AI PRODUCT',
    art: 'pathfinder',
    summary: 'An AI-assisted career and project pathway tool that maps user interests to practical next steps.',
    categories: ['ai', 'web', 'frontend'],
    technologies: [],
    technologyNote: 'The public repository contains a README but no implementation files, so its programming languages and framework stack are not documented.',
    overview: 'PathFinder AI is described in its public README as a conversational assistant for South African youth exploring education, employment, skills development, and entrepreneurship pathways.',
    role: 'I helped shape the product idea into a working interface and kept the user journey clear, helpful, and easy to understand.',
    developed: 'A conversational guidance concept that considers a user’s education, skills, interests, goals, location, experience, and challenges.',
    problem: 'Young people need relevant guidance as they explore education, employment, skills development, and entrepreneurship.',
    solution: 'The README describes a conversational assistant that uses a person’s background and goals to provide tailored pathway guidance.',
    features: ['Conversational guidance', 'Personalised education and employment pathways', 'Skills development and entrepreneurship options'],
    challenge: 'Implementation challenges are not described in the publicly available README.',
    architecture: {
      frontend: 'Not documented in the accessible repository.',
      backend: 'Not documented in the accessible repository.',
      database: 'The public README does not identify a database.',
      api: 'The README describes a conversational AI assistant but does not specify an AI provider, API, or integration.'
    },
    repositoryStatus: 'The linked public repository contains a README only; source-level architecture and implementation details are not available there.',
    repository: 'https://github.com/AbramOnthatile/pathfinder',
    demo: 'https://pathfinder-oput7928.manus.space/'
  },
  {
    slug: 'spam-detect',
    name: 'Spam Detect',
    badge: 'MACHINE LEARNING',
    art: 'signal',
    summary: 'A Python text-classification workflow for distinguishing spam from legitimate messages.',
    categories: ['ai', 'backend', 'web'],
    technologies: ['Python', 'Machine Learning', 'Text Analysis', 'Classification'],
    overview: 'Spam Detect is a Python-based text-classification project designed to identify whether a message is likely spam or legitimate content.',
    role: 'I contributed to the model workflow, prepared text data, and implemented a practical classification approach.',
    developed: 'A workflow that processes message text and applies classification to distinguish spam from non-spam content.',
    problem: 'Spam messages create noise and reduce trust in communication systems, so unwanted content needs to be filtered reliably.',
    solution: 'Text-processing and classification concepts are used to review message content and determine whether it matches spam characteristics.',
    features: ['Text preprocessing', 'Message classification logic', 'Spam and legitimate content detection', 'Practical Python ML workflow'],
    process: 'Prepared data, interpreted features, and implemented a classification approach that makes decisions from message patterns.',
    challenge: 'Interpreting text features so the system could recognise meaningful differences between spam and normal messages.',
    learned: 'I strengthened my understanding of Python machine learning, text processing, and practical classification workflows.',
    repository: 'https://github.com/AbramOnthatile/spamDectect.git'
  },
  {
    slug: 'ai-kitchen-recipe-generator',
    name: 'AI Kitchen Recipe Generator',
    badge: 'AI PRODUCT',
    art: 'pathfinder',
    summary: 'A recipe builder that lets users enter ingredients and choose dietary, meal-type, and cooking-time preferences.',
    categories: ['ai', 'web', 'frontend'],
    technologies: ['React', 'TypeScript', 'TanStack Start', 'Tailwind CSS'],
    technologyNote: 'These technologies are listed in the existing portfolio. The linked source repository is unavailable, so the stack could not be checked against implementation files.',
    overview: 'The live KitchenChef demo presents a recipe builder where users enter ingredients and choose dietary preferences, meal type, and a maximum cooking time before requesting a recipe.',
    role: 'I built the ingredient and preference flow shown in the live demo, from ingredient entry to recipe-request settings.',
    developed: 'The live interface supports ingredient entry and quick-add suggestions, with controls for dietary preferences, meal type, and maximum cooking time.',
    problem: 'Choosing a meal can be difficult when people want to use ingredients they already have and account for dietary needs or available time.',
    solution: 'A focused recipe-builder interface collects ingredients and preferences before the user requests a recipe.',
    features: ['Enter ingredients manually or choose quick-add suggestions', 'Select a dietary preference', 'Choose a meal type', 'Set a maximum cooking time', 'Open the prompt library'],
    process: 'The live interface groups ingredient entry and meal preferences into a single recipe request flow.',
    challenge: 'Collecting ingredients, dietary preferences, meal type, and time constraints without making the recipe request cumbersome.',
    architecture: {
      frontend: 'The live demo shows a recipe-builder interface. Source-level component and framework architecture could not be verified.',
      backend: 'Not documented in the accessible live demo; the linked source repository is unavailable.',
      database: 'No database technology is documented in the accessible project information.',
      api: 'The demo presents an AI recipe workflow, but the AI provider, endpoint, and integration details are not documented.'
    },
    repositoryStatus: 'The GitHub URL listed for this project currently returns 404. A working public repository link is needed before source details can be verified.',
    repository: null,
    demo: 'https://pixel-perfect-replay-017.lovable.app/'
  },
  {
    slug: 'banking',
    name: 'Python Banking Application',
    badge: 'PYTHON',
    art: 'ledger',
    summary: 'An educational banking application demonstrating accounts, transaction handling, and basic persistence.',
    categories: ['backend'],
    technologies: ['Python', 'Flask', 'SQLite'],
    overview: 'A simple demonstration of account management, transaction handling, and basic persistence for educational purposes.',
    role: 'I implemented the core account models, transaction processing logic, and an interface demonstrating deposit, withdrawal, and transfer flows.',
    developed: 'Account creation, balance queries, deposits, withdrawals, and transfer operations with basic validation and error handling.',
    features: ['Account management', 'Deposit and withdrawal flows', 'Transfers and balance queries', 'Validation and error handling'],
    repository: 'https://github.com/AbramOnthatile/bankBanking.git'
  },
  {
    slug: 'sudoku',
    name: 'Sudoku Game',
    badge: 'GAME LOGIC',
    art: 'grid',
    summary: 'A Python Sudoku solver focused on board validation and logical puzzle solving.',
    categories: ['backend', 'frontend'],
    technologies: ['Python', 'Puzzle Logic', 'Game Development', 'Board Validation'],
    overview: 'A Python-based Sudoku project that validates boards and solves puzzles using logical algorithms.',
    role: 'I contributed to implementing the core puzzle logic, validating board rules, and creating a playable experience.',
    developed: 'The gameplay structure, including number placement rules, validation logic, and a playable board flow.',
    problem: 'Games require precise rules and reliable logic so every action is valid and gameplay remains consistent.',
    solution: 'The game mechanics are implemented in a clean, testable way that supports valid moves and logical progression.',
    features: ['Sudoku board and number logic', 'Move validation rules', 'Playable puzzle flow', 'Interactive game structure'],
    process: 'Translated Sudoku rules into code, built the board mechanics, and checked that the game logic behaved consistently.',
    challenge: 'Ensuring each move followed the correct row, column, and subsection rules.',
    learned: 'I improved my understanding of game logic, rule validation, and structured Python applications.',
    repository: 'https://github.com/AbramOnthatile/soduko.git'
  },
  {
    slug: 'uno',
    name: 'UNO Game',
    badge: 'GAME LOGIC',
    art: 'cards',
    summary: 'A Python card game implementing turn progression, card rules, and consistent game-state behavior.',
    categories: ['backend', 'frontend'],
    technologies: ['Python', 'Game Logic', 'Card Mechanics', 'Turn System'],
    overview: 'A Python-based card game built to replicate familiar gameplay rules and turn-based interactions in a structured form.',
    role: 'I worked on the game logic and interaction flow, shaping a playable version of card mechanics and turn progression.',
    developed: 'The card-game flow, including turn handling, rule enforcement, and logic for smooth player interaction.',
    problem: 'Card games need consistent rules and clear turns to feel fair and playable when multiple actions are involved.',
    solution: 'Core UNO mechanics are implemented so turn-based play and card rules remain consistent throughout the game.',
    features: ['Turn-based gameplay', 'Card matching and validation', 'Game-state progression', 'Interactive player flow'],
    process: 'Translated game rules into object-based logic and created a consistent flow for player turns and card validation.',
    challenge: 'Ensuring card rules and turn sequence matched the intended gameplay logic.',
    learned: 'I developed stronger skills in game-state design, rule-driven programming, and interactive application logic.',
    repository: 'https://github.com/AbramOnthatile/uno.git'
  }
];

export const showcasedProjects = projects.filter(({ slug }) => ['hoodline', 'pathfinder-ai', 'ai-kitchen-recipe-generator'].includes(slug));

export const skillGroups = [
  {
    name: 'Programming Languages',
    icon: 'code',
    description: 'Languages used in application logic and web development.',
    items: [
      { name: 'Java', icon: 'java', description: 'Object-oriented programming and backend application development.' },
      { name: 'JavaScript', icon: 'javascript', description: 'Interactive interfaces and application behavior.' },
      { name: 'Python', icon: 'python', description: 'Backend development, scripting, and application logic.' },
      { name: 'PHP', icon: 'php', description: 'Server-side scripting and web application development.' },
      { name: 'HTML5', icon: 'html5', description: 'Structuring semantic content for web pages.' },
      { name: 'CSS3', icon: 'css', description: 'Styling responsive layouts and interface details.' },
      { name: 'SQL', icon: 'database', description: 'Writing relational queries and working with structured data.' }
    ]
  },
  {
    name: 'Backend Frameworks & Technologies',
    icon: 'server',
    description: 'Tools for server-side applications and REST API development.',
    items: [
      { name: 'Spring Boot', icon: 'springboot', description: 'Building Java backend applications and RESTful APIs.' },
      { name: 'Django', icon: 'django', description: 'Building structured web applications with Python.' },
      { name: 'Flask', icon: 'flask', description: 'Building lightweight Python web applications and APIs.' },
      { name: 'Laravel', icon: 'laravel', description: 'Developing PHP web applications with a structured framework.' },
      { name: 'Node.js', icon: 'nodedotjs', description: 'Running JavaScript on the server for application features.' },
      { name: 'Express.js', icon: 'express', description: 'Creating routes and REST endpoints for Node.js applications.' }
    ]
  },
  {
    name: 'Frontend Frameworks & Libraries',
    icon: 'layout',
    description: 'Libraries and frameworks for building responsive user interfaces.',
    items: [
      { name: 'React', icon: 'react', description: 'Developing reusable components and interactive user interfaces.' },
      { name: 'Bootstrap', icon: 'bootstrap', description: 'Building responsive layouts with reusable interface components.' },
      { name: 'Material UI', icon: 'mui', description: 'Composing React interfaces with Material Design components.' }
    ]
  },
  {
    name: 'Databases',
    icon: 'database',
    description: 'Relational data storage and query fundamentals.',
    items: [
      { name: 'MySQL', icon: 'mysql', description: 'Working with relational schemas, queries, and application data.' },
      { name: 'SQLite', icon: 'sqlite', description: 'Using a lightweight relational database for application data.' },
      { name: 'Apache Derby', icon: 'database', description: 'Working with relational tables, queries, and structured application data.' }
    ]
  },
  {
    name: 'Software Testing & Quality Assurance',
    icon: 'testing',
    description: 'Practices covered through software quality assurance training at CAPACITI.',
    items: [
      { name: 'Manual Testing', icon: 'manual-testing', description: 'Checking application behavior against expected outcomes.' },
      { name: 'Test Planning', icon: 'test-planning', description: 'Defining testing scope, scenarios, and expected results.' },
      { name: 'Test Case Design', icon: 'test-cases', description: 'Writing repeatable steps with clear expected outcomes.' },
      { name: 'Functional Testing', icon: 'functional-testing', description: 'Checking features against their stated requirements.' },
      { name: 'Bug Reporting', icon: 'bug-reporting', description: 'Recording reproducible steps and observed results.' },
      { name: 'API Testing', icon: 'api-testing', description: 'Inspecting endpoint requests, responses, and error behavior.' },
      { name: 'Regression Testing', icon: 'regression-testing', description: 'Rechecking existing flows after a change.' }
    ]
  },
  {
    name: 'Development Tools',
    icon: 'workflow',
    description: 'Tools used to write code, manage changes, and inspect APIs.',
    items: [
      { name: 'Git', icon: 'git', description: 'Tracking code changes and working with version history.' },
      { name: 'GitHub', icon: 'github', description: 'Hosting repositories and collaborating on source code.' },
      { name: 'Visual Studio Code', icon: 'visualstudiocode', description: 'Editing and debugging application code.' },
      { name: 'IntelliJ IDEA', icon: 'intellijidea', description: 'Developing and navigating Java applications.' },
      { name: 'Postman', icon: 'postman', description: 'Sending API requests and inspecting responses.' }
    ]
  }
];

export const certificates = [
  { title: 'Diploma Completion Letter', organisation: 'Cape Peninsula University of Technology', detail: 'ICT Application Development', type: 'Main credential', file: 'Diploma-Completion Letter.pdf' },
  { title: 'Google AI Essentials Specialization', organisation: 'Google', detail: 'AI learning certification', type: 'Credential', file: 'Google AI Essentials Specialization.pdf' },
  { title: 'Python for Data Science, AI & Development', organisation: 'IBM / Coursera', detail: 'Python and AI fundamentals', type: 'Training', file: 'Python for Data Science, AI & Development.pdf' },
  { title: 'Introduction to Artificial Intelligence (AI)', organisation: 'AI Foundations', detail: 'AI concepts and applications', type: 'Skill path', file: 'Introduction to Artificial Intelligence (AI).pdf' },
  { title: 'Generative AI with Large Language Models', organisation: 'AI and LLM learning path', detail: 'Prompting and model workflows', type: 'Professional growth', file: 'Generative AI with Large Language Models.pdf' },
  { title: 'Supervised Machine Learning', organisation: 'Machine learning fundamentals', detail: 'Regression and classification', type: 'Learning', file: 'Supervised Machine Learning.pdf' },
  { title: 'Unsupervised Learning', organisation: 'Machine learning fundamentals', detail: 'Clustering and patterns', type: 'Learning', file: 'Unsupervised Learning.pdf' },
  { title: 'Discover the Art of Prompting', organisation: 'Prompt engineering', detail: 'Practical prompting skills', type: 'Learning', file: 'Discover the Art of Prompting.pdf' }
].map((certificate) => ({ ...certificate, url: certificateUrl(certificate.file) }));