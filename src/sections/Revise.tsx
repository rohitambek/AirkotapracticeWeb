import FadeContent from '@/components/FadeContent'
import notes from '@/assets/screenshots/formula-notes-crop.webp'
import analytics from '@/assets/screenshots/analytics-crop.webp'

export default function Revise() {
  return (
    <section id="revise" className="py-24 md:py-36">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
        <FadeContent effect="develop" duration={1100}>
          <img
            src={notes}
            alt="Formula sheet for Units and Measurements, showing dimensional formulas and error rules"
            width={659}
            height={396}
            loading="lazy"
            className="w-full rounded-xl border border-navy/10"
          />
        </FadeContent>
        <div>
          <h2 className="display text-[clamp(2rem,3.6vw,3.1rem)] text-navy">The formula, not the whole chapter.</h2>
          <p className="mt-5 max-w-[28rem] text-lg leading-relaxed text-ink/80">
            Formula sheets keep each chapter’s equations, values and units on one screen, for the night before a test.
          </p>
        </div>
      </div>

      <div className="wrap mt-24 grid items-center gap-10 md:mt-36 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <h2 className="display text-[clamp(2rem,3.6vw,3.1rem)] text-navy">See which subject is costing you.</h2>
          <p className="mt-5 max-w-[28rem] text-lg leading-relaxed text-ink/80">
            After each test, compare accuracy by subject and see how much of the syllabus you have actually tried.
          </p>
        </div>
        <FadeContent effect="develop" duration={1100} className="order-first lg:order-none">
          <img
            src={analytics}
            alt="Subject analysis with a strength radar and accuracy for Physics, Chemistry and Biology"
            width={887}
            height={388}
            loading="lazy"
            className="w-full rounded-xl border border-navy/10"
          />
        </FadeContent>
      </div>
    </section>
  )
}
