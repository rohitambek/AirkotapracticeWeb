import FadeContent from '@/components/FadeContent'
import bank from '@/assets/screenshots/question-bank-crop.webp'
import answer from '@/assets/screenshots/answer-crop.webp'
import scorecard from '@/assets/screenshots/scorecard-crop.webp'

const h2 = 'display text-[clamp(2rem,3.6vw,3.1rem)] text-navy'
const frame = 'w-full rounded-xl border border-navy/10 bg-white shadow-[0_30px_60px_-30px_rgb(0_9_78/0.35)]'

/** Real screens from the app: finding a question, answering it, then reviewing the test */
export default function AppGallery() {
  return (
    <section className="bg-tint py-20 md:py-32">
      <div className="wrap grid gap-24 md:gap-36">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
          <div>
            <h2 className={h2}>Every question has a chapter.</h2>
            <p className="mt-5 max-w-[28rem] text-lg leading-relaxed text-ink/80">
              Open a subject, pick a chapter and see how far you have got. Previous-year questions sit beside the practice
              ones.
            </p>
          </div>
          {/* The answer card overlaps the list it came from */}
          <FadeContent effect="develop" duration={1100} className="md:pb-28">
            <div className="relative">
              <img
                src={bank}
                alt="Physics question bank for Class 11, listing chapters with progress bars"
                width={920}
                height={596}
                loading="lazy"
                className={`${frame} md:w-[88%]`}
              />
              <img
                src={answer}
                alt="A physics question answered correctly, with option B marked in green"
                width={838}
                height={374}
                loading="lazy"
                className={`${frame} p-3 max-md:mt-5 md:absolute md:right-0 md:-bottom-28 md:w-[62%]`}
              />
            </div>
          </FadeContent>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.9fr_1fr] lg:gap-16">
          <FadeContent effect="develop" duration={1100}>
            <img
              src={scorecard}
              alt="Scorecard table with attempted, correct and incorrect answers for Physics, Chemistry and Biology"
              width={917}
              height={336}
              loading="lazy"
              className={frame}
            />
          </FadeContent>
          <div className="max-lg:order-first">
            <h2 className={h2}>The test is not over when you submit.</h2>
            <p className="mt-5 max-w-[28rem] text-lg leading-relaxed text-ink/80">
              Each scorecard shows what you tried, what you skipped and what you got wrong in every subject.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
