import type { ReactNode } from 'react'
import DemoTest from '@/components/DemoTest'
import PageHero from '@/components/PageHero'
import Closing from '@/sections/Closing'
import TryQuestion from '@/sections/TryQuestion'

const h2 = 'display text-[clamp(2rem,3.6vw,3.1rem)] text-navy'

const sheets: { title: string; lines: [string, ReactNode][] }[] = [
  {
    title: 'Motion in a straight line',
    lines: [
      ['Velocity', <>v = u + at</>],
      ['Displacement', <>s = ut + ½at²</>],
      ['Without time', <>v² = u² + 2as</>],
      ['In the nth second', <>s<sub>n</sub> = u + ½a(2n − 1)</>],
      ['Dropped from height h', <>v = √(2gh), t = √(2h/g)</>],
    ],
  },
  {
    title: 'Current electricity',
    lines: [
      ['Ohm’s law', <>V = IR</>],
      ['Resistance of a wire', <>R = ρl/A</>],
      ['In series', <>R = R<sub>1</sub> + R<sub>2</sub></>],
      ['Two in parallel', <>R = R<sub>1</sub>R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>)</>],
      ['Power', <>P = VI = I²R = V²/R</>],
    ],
  },
  {
    title: 'Acids and bases, at 25 °C',
    lines: [
      ['pH', <>pH = −log[H⁺]</>],
      ['pH and pOH', <>pH + pOH = 14</>],
      ['Weak acid', <>[H⁺] ≈ √(K<sub>a</sub>C)</>],
      ['Acidic buffer', <>pH = pK<sub>a</sub> + log([salt]/[acid])</>],
    ],
  },
]

const tips = [
  ['Take the paper in rounds', 'First answer everything you can finish in under a minute. Come back for the longer ones. It stops one hard question from eating ten minutes.'],
  ['Know when a guess is worth it', 'With +4 and −1, a blind guess among four options gains almost nothing on average. If you can rule out two options, it is usually worth answering. In MHT-CET, with no negative marking, answer everything.'],
  ['Review for as long as you test', 'Sort each mistake into one of three: did not know it, misread it, or ran out of time. Each has a different fix.'],
  ['Sit mocks at exam time', 'If your paper is in the afternoon, take your mocks in the afternoon, in one sitting, with your phone away.'],
  ['Stop adding chapters near the end', 'In the last two weeks, revise what you have starred and take full papers. New chapters rarely pay back that late.'],
]

export default function Resources() {
  return (
    <>
      <PageHero title="Useful before you even sign up.">
        <p>A short demo test, three formula sheets and some honest exam advice. All free, no account needed.</p>
      </PageHero>

      <section id="demo" className="bg-tint py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
          <div>
            <h2 className={h2}>Demo test</h2>
            <p className="mt-4 leading-relaxed text-ink/80">You see your score and every solution at the end.</p>
          </div>
          <DemoTest />
        </div>
      </section>

      <section id="notes" className="py-20 md:py-28">
        <div className="wrap">
          <h2 className={h2}>Sample formula sheets</h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-10">
            {sheets.map((sheet) => (
              <div key={sheet.title} className="border-t-2 border-navy pt-5">
                <h3 className="text-xl font-bold text-navy">{sheet.title}</h3>
                <dl className="mt-4">
                  {sheet.lines.map(([name, formula]) => (
                    <div key={name} className="border-b border-navy/15 py-3">
                      <dt className="text-sm text-ink/80">{name}</dt>
                      <dd className="mt-1 text-lg font-medium text-navy">{formula}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TryQuestion />

      <section id="tips" className="py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
          <h2 className={h2}>Exam tips that cost nothing</h2>
          <dl className="border-t border-navy/20">
            {tips.map(([title, body]) => (
              <div key={title} className="border-b border-navy/20 py-6">
                <dt className="text-xl font-bold text-navy">{title}</dt>
                <dd className="mt-2 max-w-[42rem] leading-relaxed text-ink/80">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Closing />
    </>
  )
}
