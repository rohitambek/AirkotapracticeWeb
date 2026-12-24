import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { APP_URL } from '@/lib/site'

const questions = [
  {
    subject: 'Physics',
    text: 'A uniform wire of resistance 36 Ω is bent into a circle. What is the effective resistance between two points on it that are 30° apart, as seen from the centre?',
    options: ['2.75 Ω', '3 Ω', '33 Ω', '36 Ω'],
    answer: 0,
    solution: 'The short arc is 30/360 of the wire, so 3 Ω. The rest is 33 Ω. In parallel: (3 × 33) / 36 = 2.75 Ω.',
  },
  {
    subject: 'Physics',
    text: 'A stone is dropped from a tower 20 m high. Taking g = 10 m/s², how fast is it moving when it hits the ground?',
    options: ['10 m/s', '20 m/s', '40 m/s', '5 m/s'],
    answer: 1,
    solution: 'It starts from rest, so v² = 2gh = 2 × 10 × 20 = 400 and v = 20 m/s.',
  },
  {
    subject: 'Chemistry',
    text: 'What is the pH of a 0.001 M solution of HCl at 25 °C?',
    options: ['1', '2', '3', '11'],
    answer: 2,
    solution: 'HCl ionises fully, so [H⁺] = 10⁻³ M and pH = −log(10⁻³) = 3.',
  },
  {
    subject: 'Biology',
    text: 'Where in a eukaryotic cell does the Krebs cycle take place?',
    options: ['Cytoplasm', 'Mitochondrial matrix', 'Ribosome', 'Golgi apparatus'],
    answer: 1,
    solution: 'Glycolysis happens in the cytoplasm. The Krebs cycle follows in the matrix of the mitochondrion.',
  },
  {
    subject: 'Mathematics',
    text: 'What is the derivative of x² sin x with respect to x?',
    options: ['2x cos x', 'x² cos x', '2x sin x + x² cos x', '2x sin x − x² cos x'],
    answer: 2,
    solution: 'By the product rule: (x²)′ sin x + x² (sin x)′ = 2x sin x + x² cos x.',
  },
]
const LIMIT = 5 * 60

export default function DemoTest() {
  const [stage, setStage] = useState<'ready' | 'running' | 'done'>('ready')
  const [at, setAt] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null))
  const [left, setLeft] = useState(LIMIT)

  useEffect(() => {
    if (stage !== 'running') return
    const end = Date.now() + LIMIT * 1000
    const id = setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      setLeft(s)
      if (s === 0) setStage('done')
    }, 250)
    return () => clearInterval(id)
  }, [stage])

  const start = () => {
    setAnswers(questions.map(() => null))
    setAt(0)
    setLeft(LIMIT)
    setStage('running')
  }

  if (stage === 'ready')
    return (
      <div className="rounded-xl bg-white p-7 md:p-10">
        <p className="text-xl font-semibold text-navy">5 questions, 5 minutes, +4 and −1 marking</p>
        <p className="mt-3 max-w-[34rem] leading-relaxed text-ink/80">
          Two from Physics and one each from Chemistry, Biology and Mathematics. You do not need an account, and nothing is
          saved.
        </p>
        <button type="button" onClick={start} className="btn-amber mt-7 cursor-pointer">
          Start the demo test
        </button>
      </div>
    )

  if (stage === 'done') {
    const right = answers.filter((a, i) => a === questions[i].answer).length
    const blank = answers.filter((a) => a === null).length
    const wrong = questions.length - right - blank
    const score = right * 4 - wrong
    return (
      <div className="rounded-xl bg-white p-7 md:p-10">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} role="status" className="text-navy">
          <span className="display text-7xl">{String(score).replace('-', '−')}</span>
          <span className="ml-3 font-semibold">out of 20</span>
        </motion.p>
        <p className="mt-2 text-ink/80">
          {right} correct, {wrong} wrong, {blank} not answered
        </p>
        <ol className="mt-8 border-t border-navy/20">
          {questions.map((q, i) => {
            const a = answers[i]
            const ok = a === q.answer
            return (
              <li key={q.text} className="border-b border-navy/15 py-5">
                <p className="font-medium text-navy">{q.text}</p>
                <p className={`mt-2 font-semibold ${a === null ? 'text-ink/75' : ok ? 'text-right-answer' : 'text-wrong-answer'}`}>
                  {a === null ? 'Not answered.' : ok ? 'Correct.' : `You chose ${q.options[a]}.`} Answer: {q.options[q.answer]}
                </p>
                <p className="mt-1 leading-relaxed text-ink/80">{q.solution}</p>
              </li>
            )
          })}
        </ol>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={APP_URL} className="btn-amber">
            Take a full mock
          </a>
          <button type="button" onClick={start} className="link cursor-pointer">
            Try the demo again
          </button>
        </div>
      </div>
    )
  }

  const q = questions[at]
  const last = at === questions.length - 1
  return (
    <div className="rounded-xl bg-white p-7 md:p-10">
      <div className="flex items-baseline justify-between gap-4 border-b border-navy/15 pb-4 font-semibold text-navy">
        <span>
          Question {at + 1} of {questions.length}
          <span className="ml-3 font-normal text-ink/75">{q.subject}</span>
        </span>
        <span role="timer" aria-label="Time left" className={`tabular-nums ${left <= 30 ? 'text-wrong-answer' : ''}`}>
          {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
        </span>
      </div>
      <motion.fieldset key={at} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
        <legend className="pt-6 text-xl leading-relaxed font-medium text-navy">{q.text}</legend>
        <div className="mt-6 grid gap-3">
          {q.options.map((option, i) => (
            <label
              key={option}
              className="flex cursor-pointer items-center gap-4 rounded-lg border-2 border-navy/15 px-5 py-3.5 font-medium text-navy transition-colors hover:border-blue has-checked:border-blue has-checked:bg-tint has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-blue"
            >
              <input
                type="radio"
                name={`demo-${at}`}
                checked={answers[at] === i}
                onChange={() => setAnswers((prev) => prev.map((v, k) => (k === at ? i : v)))}
                className="size-4 accent-blue"
              />
              {option}
            </label>
          ))}
        </div>
      </motion.fieldset>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <button type="button" onClick={() => (last ? setStage('done') : setAt(at + 1))} className="btn-amber cursor-pointer">
          {last ? 'Submit test' : 'Next question'}
        </button>
        {at > 0 && (
          <button type="button" onClick={() => setAt(at - 1)} className="link cursor-pointer">
            Previous
          </button>
        )}
        {answers[at] !== null && (
          <button
            type="button"
            onClick={() => setAnswers((prev) => prev.map((v, k) => (k === at ? null : v)))}
            className="link cursor-pointer"
          >
            Clear answer
          </button>
        )}
      </div>
    </div>
  )
}
