import { Link } from 'react-router'
import PageHero from '@/components/PageHero'
import { site } from '@/lib/site'
import Closing from '@/sections/Closing'

const h2 = 'display text-[clamp(2rem,3.6vw,3.1rem)] text-navy'

const promises = [
  ['We do not invent results', 'You will not find made-up ranks, student counts or reviews here. When students share real results, we will publish them with their written consent.'],
  ['We say what we are not', 'We are independent, and not affiliated with NTA or the State CET Cell. For dates and rules, trust the official notices over us.'],
  ['You can try before you pay', 'The free account is a real way to study, not a locked door.'],
]

export default function About() {
  return (
    <>
      <PageHero title="Kota-style rigour, from wherever you study.">
        <p>
          Air Kota Practice is a test platform for NEET, JEE Main and <span className="whitespace-nowrap">MHT-CET</span>. It brings notes, questions, timed papers and
          analysis into one place.
        </p>
      </PageHero>

      {site.founderStory.length > 0 && (
        <section className="pt-20 md:pt-28">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
            <h2 className={h2}>Our story</h2>
            <div className="grid gap-5 text-lg leading-relaxed text-ink/85">
              {site.founderStory.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <h2 className={h2}>What we promise students</h2>
          <dl className="border-t border-navy/20">
            {promises.map(([title, body]) => (
              <div key={title} className="border-b border-navy/20 py-6">
                <dt className="text-xl font-bold text-navy">{title}</dt>
                <dd className="mt-2 max-w-[40rem] leading-relaxed text-ink/80">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {site.team.length > 0 && (
        <section className="bg-tint py-20 md:py-28">
          <div className="wrap">
            <h2 className={h2}>The people behind it</h2>
            <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {site.team.map((p) => (
                <li key={p.name}>
                  {p.photo && <img src={p.photo} alt="" className="mb-5 aspect-square w-full rounded-xl object-cover" />}
                  <h3 className="text-xl font-bold text-navy">{p.name}</h3>
                  <p className="mt-1 text-ink/80">{p.role}</p>
                  <p className="text-ink/80">{p.qualification}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="pb-20 md:pb-28">
        <div className="wrap">
          <p className="text-lg text-ink/80">
            Found a wrong answer or have an idea?{' '}
            <Link to="/contact" className="link">
              Tell us
            </Link>
          </p>
        </div>
      </section>
      <Closing />
    </>
  )
}
