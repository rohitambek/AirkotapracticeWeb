import { Link } from 'react-router'
import SplitText from '@/components/SplitText'
import { exams } from '@/data/exams'
import { APP_URL } from '@/lib/site'

export default function Closing() {
  return (
    <section className="bg-tint text-navy">
      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[1.7fr_1fr] lg:items-end">
        <div>
          <SplitText
            tag="h2"
            text="Your first mock is waiting."
            splitType="words"
            textAlign="left"
            delay={80}
            duration={0.9}
            className="display pb-[0.2em] text-[clamp(2.75rem,6.5vw,5.75rem)]"
          />
          <a href={APP_URL} className="btn-amber mt-9">
            Start free
          </a>
        </div>
        <ul className="border-t border-navy/20">
          {exams.map((exam) => (
            <li key={exam.slug} className="border-b border-navy/20">
              <Link
                to={`/exams/${exam.slug}`}
                className="block py-4 text-lg font-semibold underline-offset-4 hover:underline"
              >
                About {exam.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
