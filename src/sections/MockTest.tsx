import { useRef } from 'react'
import { useMotionValue, useReducedMotion, useScroll } from 'motion/react'
import Laptop from '@/components/Laptop'
import mock from '@/assets/screenshots/mock-test-crop.webp'

const points = [
  ['The clock is real', 'Time left for the paper and time spent on each question, side by side.'],
  ['Move like you will on the day', 'Jump to any of the 180 questions in a NEET paper, or mark one to review later.'],
  ['Lose nothing', 'Leave a test unfinished and your answers and remaining time are saved for when you resume.'],
]

export default function MockTest() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 45%', 'end end'] })
  const open = useMotionValue(1)

  return (
    <section id="mock-test" className="overflow-clip bg-night py-24 text-white md:py-36">
      <div className="wrap">
        <h2 className="display max-w-[11em] text-[clamp(2.25rem,4.6vw,4rem)] lg:ml-[33%]">
          180 questions. 180 minutes. No surprises.
        </h2>
      </div>

      {/* Tall track: the laptop stays in view and opens as you scroll through it */}
      <div ref={ref} className={reduce ? 'pt-16 pb-[min(26vw,20rem)]' : 'h-[125svh] md:h-[190svh]'}>
        <div className={`isolate ${reduce ? 'relative' : 'sticky top-[15svh] grid h-[70svh] items-center pb-[min(20vw,24svh)] md:top-0 md:h-svh'}`}>
          {/* Studio light, so the black finish stands out from the background */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(closest-side,rgb(63_140_255/0.42),rgb(10_63_208/0.16)_55%,transparent)]"
          />
          <Laptop
            src={mock}
            alt="A NEET mock test in Air Kota Practice: a physics question with four options, the remaining time, and a palette of numbered questions"
            progress={reduce ? open : scrollYProgress}
          />
        </div>
      </div>

      <dl className="wrap mt-14 grid gap-9 md:grid-cols-[1.3fr_1fr_1fr] md:gap-12">
        {points.map(([title, body]) => (
          <div key={title}>
            <dt className="text-xl font-bold">{title}</dt>
            <dd className="mt-2 max-w-[24rem] leading-relaxed text-white/80">{body}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
