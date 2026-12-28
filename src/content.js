// Everything the page says lives here. Edit this file to update the site.

export const person = {
  name: ['Keshav', 'Thapa', 'Xetri'],
  intro: 'I take AI from raw data to a product people can open and use.',
  now: 'Computer Science with AI student in Kathmandu. About to start a research internship, and open to remote and freelance work.',
  email: 'keshavthapa1100@gmail.com',
  phone: '+977 9761583676',
  github: 'https://github.com/keshav-4-coder',
  linkedin: 'https://www.linkedin.com/in/keshav-thapa/',
  cv: '/Keshav-Thapa-Xetri-CV.pdf',
}

const repo = (name) => `${person.github}/${name}`

// run: opens in the glass window on the page. site: opens in a new tab.
export const projects = [
  {
    id: 'store',
    title: 'Electronic Store',
    text: 'A whole shop with a buyer’s side, a seller’s side and an office. Step into each one, place an order, then pack it and send it. The shop you open is yours alone.',
    points: ['The real PHP app runs inside your browser, with its own database.'],
    stack: 'PHP, SQLite or MySQL, WebAssembly',
    code: repo('Electronic_Store'),
    run: '/live/store/',
    image: '/store.webp',
    alt: 'The Electronic Store, with drawn products and large prices on grey shelf labels.',
  },
  {
    id: 'lane',
    title: 'Lane detection',
    text: 'Give it a photo from inside a car. A neural network marks the lane lines and shows where the car sits between them.',
    points: ['The network runs on your device, so the photo is never uploaded.', 'Jibachh Yadav trained it. I built the dashboard and this demo.'],
    stack: 'Python, OpenCV, Streamlit, ONNX Runtime',
    code: repo('Automatic-lane-detection-'),
    run: 'https://keshav-4-coder.github.io/Automatic-lane-detection-/',
    image: '/lane.webp',
    alt: 'A highway photo with its lane lines marked, beside a drawing of the car centred in its lane.',
  },
  {
    id: 'dustbin',
    title: 'Smart dustbin',
    text: 'Put waste on the tray. It decides what it is, turns, and tips it into the organic or inorganic side. Needles, glass and batteries are flagged.',
    points: ['Webcam, laptop and Arduino work together, with two servos moving the tray.', 'It knows 44 kinds of waste without any training, using CLIP.'],
    stack: 'Python, OpenCV, CLIP, Arduino',
    code: repo('Waste-Detection-'),
    run: 'https://keshav-4-coder.github.io/Waste-Detection-/',
    image: '/dustbin.webp',
    alt: 'A tray between an organic bin and an inorganic bin.',
  },
  {
    id: 'sales',
    title: 'SalesML',
    text: 'Forecasts the next three months of sales, and shows how often it has been right.',
    points: ['Over 22 past tests it missed by 12.2% on average, against 13.5% for repeating last year.'],
    stack: 'Django, scikit-learn, pandas',
    code: repo('Sales-Ml-Django-Project'),
    run: '/live/sales/',
    image: '/sales.webp',
    alt: 'A SalesML forecast for the next three months, drawn after several years of monthly sales.',
  },
  {
    id: 'khata',
    title: 'Khata',
    text: 'Many small shops in Nepal sell on credit and track it in a paper notebook. Khata replaces the notebook with sales, credit, payments and stock in one place, and shows who to remind first.',
    points: [
      'Press “Try the demo shop” for a sample shop of your own.',
      'Balances are added up from the ledger every time, so they can’t drift.',
      'Money is kept as whole paisa, so nothing is lost in rounding.',
      'Two sales at once are safe, because the customer’s row is locked.',
    ],
    stack: 'Next.js, TypeScript, PostgreSQL, Prisma',
    code: repo('khata'),
    site: 'https://khata-theta-gules.vercel.app',
    image: '/khata-today.webp',
    alt: 'Khata’s Today screen: total owed, how old the debts are, and a list of customers to remind.',
  },
  {
    id: 'career',
    title: 'Career Guidance',
    text: 'Students finishing +2 tell an AI mentor what they enjoy. It asks questions, then marks out a trail with steps and realistic times that they can save and tick off.',
    points: [
      'I was the full-stack developer in a team of three, with Aashish Shrestha and Bidhan K.C.',
      'If nobody has visited for a while, it takes about a minute to wake up.',
    ],
    stack: 'React, Django, Claude API',
    code: repo('CARRIER-GUIDENCE-WITH-AI'),
    site: 'https://carrier-guidence-with-ai.onrender.com',
    image: '/career.webp',
    alt: 'A chat with the AI mentor beside a trail towards becoming a cybersecurity analyst.',
  },
  {
    id: 'interview',
    title: 'Interview Prep',
    text: 'Gemini asks interview questions for the role you want. Answer out loud or by typing, then read what worked and what to change, like notes in the margin.',
    points: [
      'Press “Try 3 questions” to practise without an account. That part uses written questions and simple checks, not Gemini.',
      'I worked on the front end with Aashish Shrestha. Kishan Chaudhary and Anil Bohara built the back end.',
      'If nobody has visited for a while, it takes about a minute to wake up.',
    ],
    stack: 'Django, JavaScript, Gemini API',
    code: repo('Interview-Prepare-with-AI'),
    site: 'https://interviewai-l3pm.onrender.com',
    image: '/interview.webp',
    alt: 'A report on a practice interview, with a score, the spoken answer and notes beside it.',
  },
  {
    id: 'flight',
    title: 'Flight booking system',
    text: 'A booking desk for a small airline, styled after an Airbus flight deck. Pick a flight, click a seat, book it.',
    points: ['The real Java desktop app runs in your browser. The first start takes a little while.', 'The first version was written with Aashish Shrestha.'],
    stack: 'Java, Swing',
    code: repo('Flight_Management_System'),
    run: '/live/flight/',
    image: '/flight.webp',
    alt: 'A list of flights beside the seat map of a plane, with one seat picked.',
  },
  {
    id: 'hospital',
    title: 'Hospital management',
    text: 'Patients, doctors and appointments in a terminal, by keyboard or mouse. It only offers times when both the doctor and the patient are free.',
    points: ['The real Python terminal app runs in your browser, with made-up patients.'],
    stack: 'Python, Textual, SQLite',
    code: repo('Hospital-Management-System'),
    run: '/live/hospital/',
    image: '/hospital.webp',
    alt: 'A terminal window listing patients with their illness, doctor and next appointment.',
  },
  {
    id: 'music',
    title: 'Sound Garage',
    text: 'A music shop where every picture is an instrument you can play, from the madal to the sarangi. Turn your sound on.',
    points: ['The browser makes every sound, so there are no recordings to download.'],
    stack: 'JavaScript, Web Audio, SVG',
    code: repo('Online-Musical-Instrument-Store'),
    run: '/live/sound-garage/',
    image: '/music.webp',
    alt: 'A painted harmonium and sarangi from Sound Garage, each with its price.',
  },
]

export const pipeline = {
  title: 'What happens around a model',
  text: 'Training is one step of five. My car price project runs all of them by itself: 19,237 listings go in, a price comes out of an API, and the model is watched in case the market moves. It explains about 82% of the differences in price.',
  steps: [
    ['Collect', 'Load the listings', 'MariaDB'],
    ['Clean', 'Fix and reshape', 'pandas'],
    ['Train', 'Compare every run', 'XGBoost, MLflow'],
    ['Serve', 'Answer with a price', 'FastAPI, Redis'],
    ['Watch', 'Notice when it drifts', 'Evidently AI'],
  ],
  note: 'Airflow runs the sequence and Docker carries it anywhere.',
}

export const road = [
  ['Now', 'Studying Computer Science with AI, starting a research internship at Sunway College, and building things that run.'],
  ['2027', 'Graduate. Put Khata in front of real shops, then train, serve and watch my own models inside it.'],
  ['2028', 'Work as an AI engineer who owns the whole path: the data, the model, the product, and what happens after launch.'],
]

export const education = [
  {
    title: 'Computer Science with Artificial Intelligence, BSc (Hons)',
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
  ['Languages', 'Python, JavaScript, TypeScript, PHP, SQL, Bash, HTML and CSS'],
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
