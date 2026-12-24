import { useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import CountUp from '@/components/CountUp'
import ExamBoard from '@/components/ExamBoard'
import type { Exam } from '@/data/exams'
import type { BoardName } from '@/lib/board'
import { APP_URL } from '@/lib/site'

type Screen = { title: string; body: ReactNode }

const screens: Record<Exam['slug'], Screen> = {
  neet: {
    title: 'Sit NEET before exam day.',
    body: (
      <>
        Timed mock tests, previous-year questions from 2000 to 2026 and formula notes for NEET (UG), JEE Main and{' '}
        <span className="whitespace-nowrap">MHT-CET.</span>
      </>
    ),
  },
  'jee-main': {
    title: 'Choose your first question well.',
    body: 'Only 75 questions in three hours, so each one matters. Practise choosing which to solve first.',
  },
  'mht-cet': {
    title: 'Leave nothing blank.',
    body: 'No negative marking means no question should be left blank. The real test is speed.',
  },
}

type Props = { exam: Exam; first: boolean; last: boolean; play: boolean; instant: boolean }

/** One exam as a full screen: its paper builds itself, then the copy appears */
export default function ExamScreen({ exam, first, last, play, instant }: Props) {
  const region = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  const [group, setGroup] = useState(0)

  const { title, body } = screens[exam.slug]
  const paper = exam.papers[group]
  const board: BoardName = exam.slug === 'mht-cet' ? (group === 0 ? 'pcm' : 'pcb') : exam.slug
  const Title = first ? 'h1' : 'h2'
  const visible = shown || instant
  const fade = `transition-opacity duration-350 ease-out motion-reduce:transition-none ${visible ? 'opacity-100' : 'opacity-0'}`

  const stats = [
    ['questions', Number(paper.total.questions)],
    ['minutes', 180],
    ['marks', exam.marks],
  ] as const

  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(55%_60%_at_50%_80%,rgb(10_63_208/0.35),transparent)] wide:bg-[radial-gradient(50%_65%_at_72%_55%,rgb(10_63_208/0.38),transparent)]"
      />
      <ExamBoard
        board={board}
        label={`The ${exam.name} paper as numbered tiles: ${paper.rows.map((r) => `${r.subject}, ${r.questions}`).join('; ')}`}
        region={region}
        play={play}
        instant={instant}
        onReveal={() => setShown(true)}
      />

      <div
        className={`wrap relative flex h-full flex-col pt-34 md:pt-42 wide:grid wide:grid-cols-[1fr_1.3fr] wide:gap-10 wide:pt-44 wide:pb-24 short:pt-36 short:pb-20 ${last ? 'pb-29' : 'pb-12'}`}
      >
        <div className="wide:self-center">
          <Title className={`display max-w-[9em] text-[clamp(2.2rem,min(5.6vw,10svh),5.5rem)] short:max-w-[12em] short:text-[clamp(2.2rem,8svh,4rem)] ${fade}`}>{title}</Title>
          <p className={`mt-2 max-w-[32rem] leading-normal text-white/85 delay-50 md:text-lg md:leading-relaxed wide:mt-6 short:mt-3 short:text-base ${fade}`}>{body}</p>

          <dl className={`mt-3 flex gap-3.5 min-[375px]:gap-5 delay-90 md:gap-8 wide:mt-8 wide:gap-10 short:mt-4 ${fade}`}>
            {stats.map(([name, value]) => (
              <div key={name} className="flex flex-row-reverse items-baseline gap-1.5 wide:flex-col-reverse wide:gap-0">
                <dt className="text-sm text-white/80">{name}</dt>
                <dd className="display text-2xl wide:text-5xl short:text-4xl">
                  <CountUp key={value} to={value} duration={1.2} startWhen={visible} />
                </dd>
              </div>
            ))}
          </dl>
          <p className={`mt-1 text-[0.8125rem] font-semibold delay-90 md:text-base wide:mt-5 short:mt-3 ${fade}`}>{exam.marking}</p>

          <div className={`mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-3 delay-90 sm:gap-x-7 wide:mt-8 short:mt-5 ${fade}`}>
            {exam.papers.length > 1 && (
              <div role="group" aria-label="Subject group" className="flex overflow-hidden rounded-lg border border-white/40">
                {exam.papers.map((p, i) => (
                  <button
                    key={p.title}
                    type="button"
                    aria-pressed={i === group}
                    onClick={() => setGroup(i)}
                    className={`cursor-pointer px-3 py-3 sm:px-4 font-semibold transition-colors duration-250 focus-visible:-outline-offset-4 ${
                      i === group ? 'bg-white text-navy' : 'hover:bg-white/10'
                    }`}
                  >
                    {p.title?.replace(' group', '')}
                  </button>
                ))}
              </div>
            )}
            <a href={APP_URL} className="btn-amber not-wide:px-5 not-wide:py-3 not-wide:text-base short:py-3">
              Start free
            </a>
            <Link
              to={first ? '/resources#try' : `/exams/${exam.slug}`}
              className="font-semibold underline decoration-white/40 underline-offset-8 hover:decoration-white"
            >
              {first ? (
                'Try one question'
              ) : (
                <>
                  Pattern<span className="max-sm:sr-only"> and chapters</span>
                </>
              )}
            </Link>
          </div>
        </div>
        <div ref={region} className="min-h-0 flex-1 not-wide:-mx-3 wide:-mr-6" />
      </div>
    </>
  )
}
