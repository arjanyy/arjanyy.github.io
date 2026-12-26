export const github = 'https://github.com/arjanyy'
export const linkedin = 'https://www.linkedin.com/in/arjanit-gojani/'
export const email = 'arjanit.gojani@student.uni-pr.edu'
export const cv = '/CV-Arjanit_Gojani.pdf'
export const sections = [
  'Home',
  'About',
  'Skills',
  'Projects',
  'Experience',
  'Achievements',
  'Contact',
]
export const categories = [
  'Web Development',
  'Java',
  'Python',
  'Algorithms',
  'Databases',
  'UI/UX',
] as const
const [web, java, python, algorithms, data, design] = categories
const www = 'fshmn-programinewww-arjanitgojani'
export type Project = {
  key: string
  title: string
  repo: string
  tags: (typeof categories)[number][]
  stack: string[]
  status: string
  summary: string
  detail: string
  demo?: string
  credit?: string
  alt: string
  tone: string
}
export const source = (p: Project) => github + '/' + p.repo
export const live = (p: Project) =>
  p.demo === 'pages' ? 'https://arjanyy.github.io/' + p.repo + '/' : p.demo
export const projects: Project[] = [
  {
    key: 'mks',
    title: 'MjeshtriKS',
    repo: 'MjeshtriKS',
    tags: [web, data],
    stack: ['React', 'Express', 'MySQL', 'Socket.IO'],
    status: 'Team project',
    demo: 'pages',
    tone: '#a6d4c5',
    summary:
      'A service directory for finding and booking tradespeople across 38 municipalities in Kosovo.',
    detail:
      'I worked on application logic, data, reservations and validation. Try searching by city in the public catalog. The full version runs locally and lets a tradesperson accept a booking and chat with the client.',
    credit: 'Built with Eliona Mulaj as our final project for WWW Programming.',
    alt: 'MjeshtriKS home page with service and municipality search',
  },
  {
    key: 'teb',
    title: 'TEB Mobile Redesign',
    repo: 'TEB-Mobile-UX',
    tags: [design, web],
    stack: ['Journey mapping', 'Wireframes', 'HTML', 'CSS', 'JavaScript'],
    status: 'Design concept',
    demo: 'pages',
    tone: '#bdd8a5',
    summary: 'A mobile banking concept for reviewing an invoice before paying a supplier.',
    detail:
      'I mapped the payment journey, compared banking interfaces and turned the wireframes into a working prototype. Pick a different invoice during review and watch the remaining balance change. The prototype uses fictional invoices and simulates each payment.',
    credit:
      'Independent academic concept. Olta Ismajli and Armelë Thaçi contributed to interviews. No affiliation with TEB Bank.',
    alt: 'TEB academic case study with the mobile invoice selection prototype',
  },
  {
    key: 'faculty',
    title: 'Faculty Meetings & Voting',
    repo: 'Projekti-09-Arjanit-Gojani',
    tags: [java, data],
    stack: ['JavaFX', 'TCP/TLS', 'MySQL', 'JUnit'],
    status: 'Desktop app',
    demo: 'pages',
    tone: '#92b7eb',
    summary:
      'A Java system for meeting invitations, agendas, votes and minutes with a check for duplicate votes.',
    detail:
      'The server checks roles and records one vote per participant. I tested simultaneous submissions with 19 attempts from 10 voters. The system accepted 10 votes and rejected the nine repeats. The web demo simulates a meeting with sample votes.',
    alt: 'Browser simulation showing the meeting agenda and voting choices',
  },
  {
    key: 'ghost',
    title: 'GhostMode AI',
    repo: 'GhostMode-AI',
    tags: [python, web],
    stack: ['Python', 'FastAPI', 'Next.js', 'TypeScript'],
    status: 'Local prototype',
    tone: '#267d72',
    summary: 'A dashboard for exploring how local rules flag suspicious links and messages.',
    detail:
      'The dashboard talks to a FastAPI service. Run it locally with fictional examples and compare the explanations for different inputs. The scores are illustrative and can be wrong. External AI analysis is optional.',
    alt: 'GhostMode dashboard showing the message and link analysis options',
  },
  {
    key: 'battle',
    title: 'Distributed Task Battle',
    repo: 'Projekt-Arjanit-Gojani',
    tags: [java],
    stack: ['Java', 'Swing', 'TCP', 'RMI', 'JSON'],
    status: 'Team project',
    tone: '#73569e',
    summary:
      'A multiplayer game with timed programming, mathematics and logic challenges and a live leaderboard.',
    detail:
      'Four Java processes share the work of coordinating players, distributing questions and scoring answers. Run two players side by side to see how the rankings change during a round.',
    credit: 'Built with Eliona.',
    alt: 'Final game scores and rankings in the Java desktop client',
  },
  {
    key: 'passport',
    title: 'Digital Passport',
    repo: 'Digital-Passport',
    tags: [design, web],
    stack: ['HTML', 'CSS', 'SVG'],
    status: 'Web project',
    demo: 'pages',
    tone: '#e1b483',
    summary:
      'An illustrated introduction to Arta Orbitë, a fictional guide to an imaginary campus.',
    detail:
      'A three-page story connects a profile, a backstory and an address. The illustration is SVG and the pages work offline without JavaScript. This expands my first week of WWW coursework.',
    alt: 'Digital passport with a hand-coded SVG campus illustration',
  },
  {
    key: 'graph',
    title: 'BFS & DFS Visualizer',
    repo: 'Arjanit-Gojani-BFS-DFS',
    tags: [algorithms, java],
    stack: ['Java', 'Swing', 'Graph traversal'],
    status: 'Team project',
    tone: '#95bada',
    summary:
      'Watch breadth-first and depth-first search explore the same graph, one vertex at a time.',
    detail:
      'The interface displays the BFS queue and the DFS stack as the searches run. Compare paths from vertex 0 to 5, then try to reach the isolated vertex 6.',
    credit: 'Built with Eliona Mulaj.',
    alt: 'Seven-vertex example from the graph traversal report, with vertex 6 isolated',
  },
  {
    key: 'library',
    title: 'Online Library',
    repo: 'Online-Library',
    tags: [data],
    stack: ['MySQL', 'XML', 'JSON', 'XQuery'],
    status: 'Team project',
    tone: '#9080cb',
    summary: 'A relational model for books, loans, reservations and late returns.',
    detail:
      'Stored procedures look up a member’s borrowing history. Triggers calculate due dates and update the available stock. The examples also show how to query the library as XML.',
    credit: 'Built with Armelë Thaçi, Gjergj Çuni, Jeta Krasniqi and Ledion Rrahimi.',
    alt: 'Diagram connecting members and books through loans',
  },
  {
    key: 'museum',
    title: 'Museum of Objects',
    repo: www + '/tree/main/JavaII',
    tags: [web, design],
    stack: ['HTML', 'CSS'],
    status: 'Coursework',
    demo: 'https://arjanyy.github.io/' + www + '/JavaII/',
    tone: '#d4bdb2',
    summary: 'A miniature online exhibition built around a key, a cup and a ticket.',
    detail:
      'I used semantic HTML and a consistent card layout to give everyday objects their own exhibits. This is one of the nine entries in the WWW course collection.',
    alt: 'The museum’s three object cards with illustrations of a key, a cup and a ticket',
  },
  {
    key: 'steffensen',
    title: 'Steffensen’s Method',
    repo: 'Steffensen-Method-Java',
    tags: [algorithms, java],
    stack: ['Java', 'Numerical analysis'],
    status: 'Reference exercise',
    demo: '#demo',
    tone: '#9983dc',
    summary: 'A root-finding exercise with a browser calculator that shows every iteration.',
    detail:
      'This is a reconstructed reference version of my numerical analysis exercise. The browser demo solves x² − c = 0. Change the starting guess to see how it affects convergence.',
    alt: 'Successive approximations to the square root of two',
  },
  {
    key: 'threads',
    title: 'Java Concurrency',
    repo: 'Java-Concurrency-Multithreading',
    tags: [java, algorithms],
    stack: ['Threads', 'AtomicInteger', 'Fork/Join'],
    status: 'Reference exercise',
    tone: '#83bfb9',
    summary:
      'Small programs that compare shared counters, limit concurrent work and split a sum across threads.',
    detail:
      'These reconstructed examples cover multithreading from my coursework. Run CounterComparison several times, then inspect how a semaphore controls access to a shared resource.',
    alt: 'Diagram of six workers sharing two permits',
  },
  {
    key: 'child',
    title: 'No Child Missed',
    repo: 'No-Child-Missed',
    tags: [web],
    stack: ['Next.js', 'NestJS', 'TypeScript', 'REST'],
    status: 'Local prototype',
    tone: '#8abae4',
    summary: 'A family appointment and reminder prototype for parents and care providers.',
    detail:
      'The local demo pairs a Next.js interface with a NestJS API. It uses shared test accounts and fictional records. Use sample data only.',
    alt: 'No Child Missed home page with a sample family dashboard',
  },
  {
    key: 'study',
    title: 'Study Planner',
    repo: 'Study-Planner',
    tags: [web],
    stack: ['React', 'Vite', 'localStorage'],
    status: 'Coursework',
    demo: 'pages',
    tone: '#97a3de',
    summary: 'Build a semester plan within an 18 ECTS credit limit.',
    detail:
      'Search for a course by code, add it to your schedule and check how many credits remain. The plan stays in this browser after a refresh.',
    alt: 'Study planner with course selection and an ECTS total',
  },
  {
    key: 'workshops',
    title: 'Workshop Catalog',
    repo: 'Workshop-Catalog',
    tags: [web],
    stack: ['JavaScript', 'Fetch', 'JSON', 'DOM'],
    status: 'Coursework',
    demo: 'pages',
    tone: '#75b5bc',
    summary: 'Search workshops, save favorites and compare durations on a chart.',
    detail:
      'Filter the catalog and watch the totals and chart adjust to the visible results. The repository includes ten Node.js tests.',
    alt: 'Workshop filter controls, summary figures and duration chart',
  },
  {
    key: 'expenses',
    title: 'Expense Manager',
    repo: 'Expense-Manager',
    tags: [web],
    stack: ['React', 'JavaScript', 'Vite'],
    status: 'Coursework',
    demo: 'pages',
    tone: '#b9a4de',
    summary: 'Filter expenses by category and compare the visible total with a €20 budget.',
    detail:
      'Try the study category to reach the budget exactly, then switch to entertainment to see the empty state.',
    alt: 'Expense cards with a category selector and budget total',
  },
  {
    key: 'courses',
    title: 'Course Catalog',
    repo: 'JavaVIII-Katalogu-i-Lendeve',
    tags: [web],
    stack: ['JavaScript', 'JSON', 'ECTS'],
    status: 'Coursework',
    demo: 'pages',
    tone: '#71b9b1',
    summary: 'An ECTS report that groups courses by semester and filters them by credit value.',
    detail:
      'Compare the active courses for semesters five and six. The bottom of the report shows the results of eight checks.',
    alt: 'Course catalog with semester controls and credit counts',
  },
  {
    key: 'chat',
    title: 'Distributed Chat',
    repo: 'arjanyy.github.io/tree/main/projects/Distributed-Chat',
    tags: [java],
    stack: ['JavaFX', 'TCP', 'Threads'],
    status: 'Local demo',
    tone: '#898cc5',
    summary: 'A multi-room chat application with unique usernames and live messages.',
    detail:
      'Connect two JavaFX clients to a local server. Create a room, join from both clients and exchange sample messages. The connection uses plain TCP.',
    alt: 'Clients exchanging messages through a shared chat server',
  },
  {
    key: 'aes',
    title: 'AES Server',
    repo: 'arjanyy.github.io/tree/main/projects/AES-Server',
    tags: [java],
    stack: ['Java', 'TCP', 'AES-GCM', 'Semaphore'],
    status: 'Local demo',
    tone: '#667994',
    summary: 'A Java exercise in server-side encryption and concurrent request limits.',
    detail:
      'The server can handle three clients at a time and returns BUSY to a fourth. It encrypts sample text after receipt. Use only fictional input on localhost.',
    alt: 'Three client requests accepted and a fourth marked busy',
  },
  {
    key: 'discount',
    title: 'Discount Calculator',
    repo: 'arjanyy.github.io/tree/main/projects/Discount-Calculator',
    tags: [web],
    stack: ['React', 'Vite'],
    status: 'Coursework',
    demo: '/projects/Discount-Calculator/docs/',
    tone: '#d09888',
    summary: 'Compare item costs as an order crosses a discount threshold.',
    detail:
      'Set the quantity to two and compare the product cards. The bag total changes from €50 to €45 after the 10% discount.',
    alt: 'Quantity control and calculated product prices',
  },
  {
    key: 'booking',
    title: 'Workshops for Two',
    repo: 'arjanyy.github.io/tree/main/projects/Workshop-Booking',
    tags: [web],
    stack: ['React', 'JavaScript'],
    status: 'Coursework',
    demo: '/projects/Workshop-Booking/docs/',
    tone: '#7ab2c0',
    summary: 'Find a workshop with space for two people and preview how many seats would remain.',
    detail:
      'The React interface filters sample workshops by availability. It simulates the result without making a real booking.',
    alt: 'Available workshop seats shown for two participants',
  },
  {
    key: 'portfolio',
    title: 'Personal Portfolio',
    repo: 'arjanyy.github.io',
    tags: [web, design],
    stack: ['React', 'TypeScript', 'Vite', 'CSS'],
    status: 'Live site',
    demo: '#home',
    tone: '#9682bb',
    summary: 'This site brings my projects, coursework and academic journey together.',
    detail:
      'The page is pre-rendered for fast reading. Press Ctrl or Command and K to jump to a project, change the theme or access my CV.',
    alt: 'Arjanit Gojani portfolio home page',
  },
]
