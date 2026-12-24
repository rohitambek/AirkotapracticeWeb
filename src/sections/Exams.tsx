import { Link } from 'react-router'
import CountUp from '@/components/CountUp'
import { exams } from '@/data/exams'

export default function Exams() {
  return (
    <section id="exams" className="py-24 md:py-36">
      <div className="wrap">
        <h2 className="display max-w-[13em] text-[clamp(2.25rem,4.6vw,4rem)] text-navy">
          Three exams, three ways to lose marks.
        </h2>
        <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-ink/80">
          Pick your exam once. The syllabus, timer and marking scheme change to match it.
        </p>

        <ul className="mt-14 border-t-2 border-navy md:mt-20">
          {exams.map((exam) => (
            <li
              key={exam.slug}
              className="grid grid-cols-[1fr_auto] items-end gap-x-6 gap-y-4 border-b border-navy/20 py-7 md:grid-cols-[1.1fr_1.5fr_auto] md:items-center md:py-9"
            >
              <h3 className="display text-3xl text-navy md:text-5xl">{exam.name}</h3>
              <div className="order-last col-span-2 leading-relaxed md:order-none md:col-span-1">
                <p className="font-semibold text-navy">{exam.subjects}</p>
                <p className="text-ink/80">{exam.marking}</p>
                <Link to={`/exams/${exam.slug}`} className="link mt-2 inline-block">
                  {exam.name} pattern and chapters
                </Link>
              </div>
              <p className="text-right whitespace-nowrap text-blue">
                <CountUp to={exam.marks} duration={1.4} className="display text-4xl md:text-6xl" />
                <span className="ml-2 text-sm font-semibold">marks</span>
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-ink/80">
          Each full paper is 180 minutes. These are the latest published patterns, so check the official notice for your year.
        </p>
      </div>
    </section>
  )
}
