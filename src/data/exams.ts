import chapters from './chapters.json'

export type ExamSlug = 'neet' | 'jee-main' | 'mht-cet'
type Row = { subject: string; questions: string; marks: string }
export type Exam = {
  slug: ExamSlug
  name: string
  fullName: string
  for: string
  marks: number
  subjects: string
  marking: string
  intro: string
  papers: { title?: string; rows: Row[]; total: Row }[]
  notes: string[]
  offers: string[]
  official: { label: string; href: string }
  chapters: { subject: string; class11: string[]; class12: string[] }[]
}

type ClassLists = { '11': string[]; '12': string[] }
const names: Record<string, string> = {
  physics: 'Physics',
  chemistry: 'Chemistry',
  maths: 'Mathematics',
  biology: 'Biology',
}
const list = (key: keyof typeof chapters) =>
  Object.entries(chapters[key] as Record<string, ClassLists>).map(([subject, c]) => ({
    subject: names[subject],
    class11: c['11'].filter((n) => n !== 'Trigonometric Functions 1'),
    class12: c['12'],
  }))

export const exams: Exam[] = [
  {
    slug: 'neet',
    name: 'NEET (UG)',
    fullName: 'National Eligibility cum Entrance Test',
    for: 'MBBS, BDS, AYUSH and veterinary courses across India',
    marks: 720,
    subjects: 'Physics, Chemistry, Biology',
    marking: '+4 for a correct answer, −1 for a wrong one',
    intro: 'Half the paper is Biology and every wrong answer costs a mark. Practise the pace and the restraint together.',
    papers: [
      {
        rows: [
          { subject: 'Physics', questions: '45', marks: '180' },
          { subject: 'Chemistry', questions: '45', marks: '180' },
          { subject: 'Biology (Botany and Zoology)', questions: '90', marks: '360' },
        ],
        total: { subject: 'Total', questions: '180', marks: '720' },
      },
    ],
    notes: [
      'Unanswered questions score zero, and each wrong answer takes a mark away.',
      'This is the 2026 pattern. The official 2027 bulletin was not out when this page was written, and a move to computer-based testing has been discussed.',
    ],
    offers: [
      'Full 180-question mocks with NEET marking',
      'Previous-year questions sorted by chapter',
      'Formula sheets for quick recall',
      'Accuracy by subject, so Physics cannot hide behind Biology',
    ],
    official: { label: 'neet.nta.nic.in', href: 'https://neet.nta.nic.in/' },
    chapters: list('NEET'),
  },
  {
    slug: 'jee-main',
    name: 'JEE Main',
    fullName: 'Joint Entrance Examination (Main)',
    for: 'NITs, IIITs and other engineering colleges, and the route to JEE Advanced',
    marks: 300,
    subjects: 'Physics, Chemistry, Mathematics',
    marking: '+4 for a correct answer, −1 for a wrong one',
    intro: 'Only 75 questions in three hours, so each one matters. Practise choosing which to solve first.',
    papers: [
      {
        rows: [
          { subject: 'Physics', questions: '20 MCQ + 5 numerical', marks: '100' },
          { subject: 'Chemistry', questions: '20 MCQ + 5 numerical', marks: '100' },
          { subject: 'Mathematics', questions: '20 MCQ + 5 numerical', marks: '100' },
        ],
        total: { subject: 'Total', questions: '75', marks: '300' },
      },
    ],
    notes: [
      'This is Paper 1, for B.E. and B.Tech. Architecture and planning have separate papers.',
      'Numerical questions have no options to choose from: you type in the answer.',
    ],
    offers: [
      'Full 75-question mocks with MCQ and numerical sections',
      'Previous-year questions sorted by chapter',
      'Timed chapter tests to check one topic at a time',
      'Time per question, compared with the pace the exam needs',
    ],
    official: { label: 'jeemain.nta.nic.in', href: 'https://jeemain.nta.nic.in/' },
    chapters: list('JEE'),
  },
  {
    slug: 'mht-cet',
    name: 'MHT-CET',
    fullName: 'Maharashtra Common Entrance Test',
    for: 'engineering, pharmacy and agriculture courses in Maharashtra',
    marks: 200,
    subjects: 'Physics, Chemistry, Mathematics or Biology',
    marking: '+2 in Mathematics, +1 in the rest, no negative marking',
    intro: 'No negative marking means no question should be left blank. The real test is speed.',
    papers: [
      {
        title: 'PCM group',
        rows: [
          { subject: 'Physics', questions: '50', marks: '50' },
          { subject: 'Chemistry', questions: '50', marks: '50' },
          { subject: 'Mathematics', questions: '50', marks: '100' },
        ],
        total: { subject: 'Total', questions: '150', marks: '200' },
      },
      {
        title: 'PCB group',
        rows: [
          { subject: 'Physics', questions: '50', marks: '50' },
          { subject: 'Chemistry', questions: '50', marks: '50' },
          { subject: 'Biology', questions: '100', marks: '100' },
        ],
        total: { subject: 'Total', questions: '200', marks: '200' },
      },
    ],
    notes: [
      'The paper runs in two 90-minute halves: Physics and Chemistry first, then Mathematics or Biology.',
      'About 80% of the paper comes from Class 12 and 20% from selected Class 11 chapters.',
    ],
    offers: [
      'Full mocks for both PCM and PCB',
      'The same two-part timing as the real paper',
      'Chapters arranged for the Maharashtra syllabus',
      'Speed tracking for each subject',
    ],
    official: { label: 'cetcell.mahacet.org', href: 'https://cetcell.mahacet.org/' },
    chapters: list('MHT-CET'),
  },
]
