import { useParams } from 'react-router'
import ExamTable from '@/components/ExamTable'
import PageHero from '@/components/PageHero'
import { exams } from '@/data/exams'
import { APP_URL } from '@/lib/site'
import Closing from '@/sections/Closing'
import NotFound from './NotFound'

const h2 = 'display text-[clamp(2rem,3.6vw,3.1rem)] text-navy'

function ClassList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-semibold text-navy">{title}</h4>
      <ul className="mt-3 grid gap-1.5 text-ink/80">
        {items.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </div>
  )
}

export default function ExamPage() {
  const { slug } = useParams()
  const exam = exams.find((e) => e.slug === slug)
  if (!exam) return <NotFound />

  return (
    <>
      <PageHero title={`${exam.name}: ${exam.marks} marks in 180 minutes.`}>
        <p>{exam.intro}</p>
        <a href={APP_URL} className="btn-amber mt-8">
          Practise for {exam.name}
        </a>
      </PageHero>

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div>
            <h2 className={h2}>The paper</h2>
            <p className="mt-5 leading-relaxed text-ink/80">
              {exam.fullName}, for {exam.for}.
            </p>
            <p className="mt-6 text-lg font-semibold text-navy">{exam.marking}</p>
            <p className="mt-6 text-sm leading-relaxed text-ink/80">
              Patterns can change each year. Confirm yours at{' '}
              <a href={exam.official.href} className="link" rel="noreferrer" target="_blank">
                {exam.official.label}
              </a>
              .
            </p>
          </div>
          <div className="grid gap-12">
            {exam.papers.map((paper) => (
              <ExamTable key={paper.title ?? exam.slug} paper={paper} name={exam.name} />
            ))}
            <ul className="grid gap-3 leading-relaxed text-ink/80">
              {exam.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-tint py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
          <ul className="border-t border-navy/20 lg:order-none">
            {exam.offers.map((o) => (
              <li key={o} className="display border-b border-navy/20 py-5 text-xl text-navy md:text-2xl">
                {o}
              </li>
            ))}
          </ul>
          <h2 className={`${h2} order-first lg:order-none`}>What you get for {exam.name}</h2>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap">
          <h2 className={h2}>Chapters in the app</h2>
          <p className="mt-5 max-w-[42rem] leading-relaxed text-ink/80">
            This is how the app is organised, not the official syllabus. It includes some chapters that recent syllabuses have
            dropped, so check the official list before you plan.
          </p>
          <div className={`mt-12 grid gap-14 border-t-2 border-navy pt-10 lg:gap-10 ${exam.chapters.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {exam.chapters.map((s) => (
              <div key={s.subject}>
                <h3 className="display text-2xl text-navy">{s.subject}</h3>
                <div className="mt-5 grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
                  <ClassList title="Class 11" items={s.class11} />
                  <ClassList title="Class 12" items={s.class12} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Closing />
    </>
  )
}
