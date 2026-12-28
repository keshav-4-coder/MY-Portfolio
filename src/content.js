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
      'Students finishing +2 tell an AI mentor what they enjoy. It asks questions, then marks out a trail with steps and realistic times that they can save and tick off.',
    role: 'I was the full-stack developer in a team of three, with Aashish Shrestha and Bidhan K.C.',
    stack: 'React, Django, Claude API',
    code: repo('CARRIER-GUIDENCE-WITH-AI'),
    image: { src: '/career.webp', alt: 'A chat with the AI mentor beside a trail towards becoming a cybersecurity analyst.' },
  },
  {
    title: 'Interview Prep with AI',
    summary:
      'Gemini asks interview questions for the role you want. Answer out loud or by typing, then read what worked and what to change, like notes in the margin.',
    role: 'I worked on the front end with Aashish Shrestha. Kishan Chaudhary and Anil Bohara built the back end.',
    stack: 'Django, JavaScript, Gemini API',
    code: repo('Interview-Prepare-with-AI'),
    image: { src: '/interview.webp', alt: 'A report on a practice interview, with a score, the spoken answer and notes beside it.' },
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
    demo: 'https://keshav-4-coder.github.io/Waste-Detection-/',
  },
]

export const moreWork = [
  {
    title: 'Lane detection',
    text: 'Marks the lane lines in a road photo and shows where the car sits between them. The network runs in your browser. Jibachh Yadav trained it, and I built the dashboard and the demo.',
    stack: 'Python, Streamlit, ONNX Runtime Web',
    code: repo('Automatic-lane-detection-'),
    demo: 'https://keshav-4-coder.github.io/Automatic-lane-detection-/',
    image: { src: '/lane.webp', alt: 'A highway photo with its lane lines marked, beside a drawing of the car centred in its lane.' },
  },
  {
    title: 'SalesML',
    text: 'Forecasts the next three months of sales, and shows how often it has been right. Over 22 past tests it missed by 12.2% on average, against 13.5% for repeating last year.',
    stack: 'Django, scikit-learn, pandas',
    code: repo('Sales-Ml-Django-Project'),
    image: { src: '/sales.webp', alt: 'A SalesML forecast for the next three months, drawn after several years of monthly sales.' },
  },
  {
    title: 'Electronic Store',
    text: 'A shop with its own pages for buyers, sellers and the office, from the cart to the doorstep. The shelves look like electronic price labels.',
    stack: 'PHP, MySQL or SQLite',
    code: repo('Electronic_Store'),
    image: { src: '/store.webp', alt: 'The Electronic Store, with drawn products and large prices on grey shelf labels.' },
  },
  {
    title: 'Sound Garage',
    text: 'A music shop where every picture is an instrument you can play. The browser makes each sound, so there are no recordings to download.',
    stack: 'JavaScript, Web Audio, SVG',
    code: repo('Online-Musical-Instrument-Store'),
    image: { src: '/music.webp', alt: 'A painted harmonium and sarangi from Sound Garage, each with its price.' },
  },
  {
    title: 'Flight booking system',
    text: 'A booking desk for a small airline, styled after an Airbus flight deck. Pick a flight, click a seat, book it. The first version was written with Aashish Shrestha.',
    stack: 'Java, Swing',
    code: repo('Flight_Management_System'),
    image: { src: '/flight.webp', alt: 'A list of flights beside the seat map of a plane, with one seat picked.' },
  },
  {
    title: 'Hospital management system',
    text: 'Patients, doctors and appointments in a terminal, by keyboard or mouse. It only offers times when both the doctor and the patient are free.',
    stack: 'Python, Textual, SQLite',
    code: repo('Hospital-Management-System'),
    image: { src: '/hospital.webp', alt: 'A terminal window listing patients with their illness, doctor and next appointment.' },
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
