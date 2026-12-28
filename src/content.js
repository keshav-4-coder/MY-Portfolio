// Everything the page says lives here. Edit this file to update the site.

export const person = {
  name: ['Keshav', 'Thapa', 'Xetri'],
  intro:
    'I’m a Computer Science with AI undergraduate in Kathmandu. I build web apps, machine learning pipelines and connected devices.',
  looking: 'I’m looking for an internship in software development or AI and automation.',
  email: 'keshavthapa1100@gmail.com',
  phone: '+977 9761583676',
  github: 'https://github.com/keshav-4-coder',
  linkedin: 'https://www.linkedin.com/in/keshav-thapa/',
  cv: '/Keshav-Thapa-Xetri-CV.pdf',
}

const repo = (name) => `${person.github}/${name}`

export const khata = {
  title: 'Khata',
  summary:
    'Many small shops in Nepal sell on credit and track it in a paper notebook. Khata replaces the notebook. It records sales, credit, payments and stock together, and shows the shopkeeper who to remind first.',
  points: [
    ['Balances can’t drift.', 'Each one is added up from its ledger entries every time, never stored.'],
    ['No rounding errors.', 'Money is kept as whole paisa, not decimals.'],
    ['Two sales at once are safe.', 'The customer’s row is locked while the credit limit is checked.'],
  ],
  stack: 'Next.js, TypeScript, PostgreSQL, Prisma, Tailwind CSS',
  code: repo('khata'),
  screens: [
    { id: 'today', label: 'Today', src: '/khata-today.webp', alt: 'Khata’s Today screen: total owed, how old the debts are, and a list of customers to remind.' },
    { id: 'customer', label: 'Customer ledger', src: '/khata-customer.webp', alt: 'A customer’s ledger in Khata, with each sale and payment and the running balance.' },
    { id: 'sale', label: 'New sale', src: '/khata-sale.webp', alt: 'Khata’s New sale screen, with items, the amount paid and the amount on credit.' },
  ],
}

export const teamApps = [
  {
    title: 'Career Guidance with AI',
    summary:
      'Students tell an AI mentor what they’re interested in and get a roadmap back, with the skills, timeline, jobs and resources for that field.',
    role: 'I was the full-stack developer in a team of three, with Aashish Shrestha and Bidhan K.C.',
    stack: 'React, Django, Claude API',
    code: repo('CARRIER-GUIDENCE-WITH-AI'),
    image: { src: '/career.webp', alt: 'The AI Career Mentor chat, with a student typing “I want to get into cybersecurity”.' },
  },
  {
    title: 'Interview Prep with AI',
    summary:
      'Pick a role, industry and level, and Gemini writes the interview questions. Answer by typing or speaking, then read feedback on what you said.',
    role: 'I worked on the front end with Aashish Shrestha. Kishan Chaudhary and Anil Bohara built the back end.',
    stack: 'Django, JavaScript, Gemini API',
    code: repo('Interview-Prepare-with-AI'),
    image: { src: '/interview.webp', alt: 'The mock interview setup form, with role, industry, experience level and topic.' },
  },
]

export const pipelines = [
  {
    title: 'Car price prediction',
    summary:
      'An automated pipeline that trains a price model on 19,237 car listings, serves it as an API and watches it for drift. The model reaches an R² of about 0.82.',
    steps: [
      ['Ingest', 'Load the listings'],
      ['Prepare', 'Clean the data'],
      ['Train', 'XGBoost, MLflow'],
      ['Serve', 'FastAPI'],
      ['Watch', 'Evidently AI'],
    ],
    note: 'Airflow runs the sequence, the data sits in MariaDB and Redis, and it all ships in Docker.',
  },
  {
    title: 'Smart dustbin',
    summary:
      'Put rubbish on the tray and it sorts organic from inorganic by itself. Needles, glass and batteries are flagged as hazards on a live dashboard.',
    steps: [
      ['See', 'Webcam, OpenCV'],
      ['Decide', 'CLIP model'],
      ['Turn', 'Arduino, servo'],
      ['Tip', 'Second servo'],
    ],
    code: repo('Waste-Detection-'),
  },
]

export const moreWork = [
  {
    title: 'Lane detection dashboard',
    text: 'A dashboard and inference engine around Jibachh Yadav’s trained U-Net lane model.',
    stack: 'Python, Streamlit, OpenCV',
    code: repo('Automatic-lane-detection-'),
  },
  {
    title: 'SalesML',
    text: 'Sales analytics and predictions from a random forest trained on 18,045 transactions.',
    stack: 'Django, scikit-learn',
    code: repo('Sales-Ml-Django-Project'),
  },
  {
    title: 'Electronic Store',
    text: 'An online shop with a cart, orders, a wishlist and an admin panel.',
    stack: 'PHP, MySQL',
    code: repo('Electronic_Store'),
  },
  {
    title: 'Flight booking system',
    text: 'A desktop app for flights, customers and bookings, written with Aashish Shrestha.',
    stack: 'Java',
    code: repo('Flight_Management_System'),
  },
  {
    title: 'Hospital management system',
    text: 'Admin, doctor and patient records, run from the terminal.',
    stack: 'Python',
    code: repo('Hospital-Management-System'),
  },
  {
    title: 'Musical instrument store',
    text: 'A shop front for instruments, with product, location and login pages.',
    stack: 'HTML, CSS, JavaScript',
    code: repo('Online-Musical-Instrument-Store'),
  },
]

export const education = [
  {
    title: 'Computer Science with Artificial Intelligence, BCS (Hons)',
    place: 'Birmingham City University, taught at Sunway College Kathmandu',
    when: '2024 to 2027 (expected)',
  },
  {
    title: '+2 Science',
    place: 'Manimukunda Secondary School and College',
    when: '2022 to 2024',
  },
]

export const skills = [
  ['Languages', 'Python, JavaScript, PHP, SQL, Bash, HTML and CSS'],
  ['Web', 'Django, React, Next.js, FastAPI, Node.js, Bootstrap'],
  ['AI and data', 'scikit-learn, XGBoost, Pandas, NumPy, MLflow, Evidently AI, Claude API, Gemini API'],
  ['Databases', 'PostgreSQL, MySQL, MariaDB ColumnStore, Redis, SQLite'],
  ['Tools', 'Docker, Airflow, Git, Linux, Jupyter, Figma, Canva'],
]

export const certifications = [
  ['Intro to Programming', 'Kaggle, 2026'],
  ['Python', 'Kaggle, 2025'],
  ['Intro to Machine Learning', 'Kaggle, 2025'],
  ['What Is Generative AI?', 'LinkedIn Learning, 2025'],
  ['Learn Python Basics', 'Programiz, 2025'],
]

export const about = [
  'I’m from Gulmi and live in Kathmandu. I taught myself Django, Docker, Airflow, MLflow and the Claude and Gemini APIs by building projects with them.',
  'Right now I’m working on a 4×4 RC car driven from a controller through a Raspberry Pi. Away from code I run Infinite Esports, a Free Fire squad that has won Champion Rush.',
]
