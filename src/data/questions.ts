import type { Question } from '../types/quiz'

export const questions: Question[] = [
  // ── Noel Lang & Ausbildung in der IT – 10 questions ──────────────────────
  {
    id: 1,
    text: 'What is the name of the learning platform founded by Noel Lang for IT apprentices?',
    answers: [
      { id: 1, text: 'IT-Azubi Academy', isCorrect: false },
      { id: 2, text: 'Ausbildung in der IT', isCorrect: true },
      { id: 3, text: 'Fachinformatiker Pro', isCorrect: false },
      { id: 4, text: 'IHK Learn Hub', isCorrect: false },
    ],
  },
  {
    id: 2,
    text: 'Which vocational school did Noel Lang graduate from as a Fachinformatiker?',
    answers: [
      { id: 1, text: 'Berufsschule Stuttgart Mitte', isCorrect: false },
      { id: 2, text: 'Gewerbeschule München Nord', isCorrect: false },
      { id: 3, text: 'Zeppelin-Gewerbeschule Konstanz', isCorrect: true },
      { id: 4, text: 'Handelsakademie Frankfurt', isCorrect: false },
    ],
  },
  {
    id: 3,
    text: 'What is the primary goal of Noel Lang\'s "Ausbildung in der IT" platform?',
    answers: [
      { id: 1, text: 'Connecting freelance developers with companies', isCorrect: false },
      { id: 2, text: 'Selling IT hardware to businesses', isCorrect: false },
      { id: 3, text: 'Helping IT apprentices prepare for the IHK final exam', isCorrect: true },
      { id: 4, text: 'Offering university degree programmes in IT', isCorrect: false },
    ],
  },
  {
    id: 4,
    text: 'How many months of platform access does a learner receive after a one-time payment on "Ausbildung in der IT"?',
    answers: [
      { id: 1, text: '6 months', isCorrect: false },
      { id: 2, text: '12 months', isCorrect: false },
      { id: 3, text: '18 months', isCorrect: true },
      { id: 4, text: '24 months', isCorrect: false },
    ],
  },
  {
    id: 5,
    text: 'Which two Fachinformatiker specialisations does "Ausbildung in der IT" target for AP Part 2 exam prep?',
    answers: [
      { id: 1, text: 'Cybersecurity & Cloud Computing', isCorrect: false },
      { id: 2, text: 'Data Science & DevOps', isCorrect: false },
      { id: 3, text: 'Anwendungsentwicklung & Systemintegration', isCorrect: true },
      { id: 4, text: 'Netzwerktechnik & Softwaretest', isCorrect: false },
    ],
  },
  {
    id: 6,
    text: 'Which community platform does "Ausbildung in der IT" use to host study groups and Q&A sessions?',
    answers: [
      { id: 1, text: 'Slack', isCorrect: false },
      { id: 2, text: 'Discord', isCorrect: true },
      { id: 3, text: 'Microsoft Teams', isCorrect: false },
      { id: 4, text: 'Reddit', isCorrect: false },
    ],
  },
  {
    id: 7,
    text: 'At which youth technology conference in Germany has Noel Lang appeared as a speaker?',
    answers: [
      { id: 1, text: 're:publica', isCorrect: false },
      { id: 2, text: 'TINCON', isCorrect: true },
      { id: 3, text: 'CeBIT Youth Summit', isCorrect: false },
      { id: 4, text: 'Bits & Pretzels', isCorrect: false },
    ],
  },
  {
    id: 8,
    text: 'How much does access to AP Part 1 exam prep on "Ausbildung in der IT" cost (including VAT)?',
    answers: [
      { id: 1, text: '29 €', isCorrect: false },
      { id: 2, text: '50 €', isCorrect: false },
      { id: 3, text: '79 €', isCorrect: true },
      { id: 4, text: '129 €', isCorrect: false },
    ],
  },
  {
    id: 9,
    text: 'What is the name of Noel Lang\'s open-source GitHub project providing curated resources for IT apprentices?',
    answers: [
      { id: 1, text: 'it-azubi-resources', isCorrect: false },
      { id: 2, text: 'awesome-fachinformatiker', isCorrect: true },
      { id: 3, text: 'fachinformatiker-wiki', isCorrect: false },
      { id: 4, text: 'ihk-prep-toolkit', isCorrect: false },
    ],
  },
  {
    id: 10,
    text: 'Which Fachinformatiker specialisation did Noel Lang complete himself during his apprenticeship?',
    answers: [
      { id: 1, text: 'Systemintegration', isCorrect: false },
      { id: 2, text: 'Digitale Vernetzung', isCorrect: false },
      { id: 3, text: 'Anwendungsentwicklung', isCorrect: true },
      { id: 4, text: 'Daten- und Prozessanalyse', isCorrect: false },
    ],
  },
]