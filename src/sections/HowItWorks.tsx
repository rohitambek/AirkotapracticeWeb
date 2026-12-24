import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'motion/react'

const steps = [
  ['Choose your exam', 'NEET, JEE Main or MHT-CET. Switch whenever you like.'],
  ['Study a chapter', 'Read the formula sheet, then work through the question bank.'],
  ['Take a test', 'One chapter in 20 minutes, or the full paper in three hours.'],
  ['Review mistakes', 'Go back through every wrong answer and star the ones to repeat.'],
  ['Improve', 'Let the analysis pick your next chapter, then go again.'],
]

export default function HowItWorks() {
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })

  return (
    <section id="how" className="py-24 md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <div>
          <h2 className="display text-[clamp(2.25rem,4.6vw,4rem)] text-navy lg:sticky lg:top-24">
            A loop you repeat until exam day.
          </h2>
        </div>
        <ol ref={ref} className="relative pl-10 md:pl-16">
          <span aria-hidden="true" className="absolute top-3 bottom-3 left-[5px] w-0.5 bg-navy/15" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: reduce ? 1 : scrollYProgress }}
            className="absolute top-3 bottom-3 left-[5px] w-0.5 origin-top bg-blue"
          />
          {steps.map(([title, body]) => (
            <li key={title} className="relative pb-12 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute top-2.5 -left-10 size-3 rounded-full border-2 border-blue bg-white md:-left-16"
              />
              <h3 className="display text-2xl text-navy md:text-3xl">{title}</h3>
              <p className="mt-2 max-w-[30rem] text-lg leading-relaxed text-ink/80">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
