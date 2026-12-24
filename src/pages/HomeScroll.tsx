import { Link } from 'react-router'
import Faq from '@/components/Faq'
import { appFaq } from '@/data/faq'
import Hero from '@/sections/Hero'
import Exams from '@/sections/Exams'
import MockTest from '@/sections/MockTest'
import HowItWorks from '@/sections/HowItWorks'
import TryQuestion from '@/sections/TryQuestion'
import Revise from '@/sections/Revise'
import FeatureList from '@/sections/FeatureList'
import Plans from '@/sections/Plans'
import Closing from '@/sections/Closing'

/** The earlier scrolling home page. Not linked: import it as Home in App.tsx to bring it back. */
export default function HomeScroll() {
  return (
    <>
      <Hero />
      <Exams />
      <MockTest />
      <HowItWorks />
      <TryQuestion />
      <Revise />
      <section className="pb-24 md:pb-36">
        <div className="wrap">
          <h2 className="display max-w-[14em] text-[clamp(2.25rem,4.6vw,4rem)] text-navy">Nine study tools, one login.</h2>
          <div className="mt-12">
            <FeatureList />
          </div>
        </div>
      </section>
      <section className="bg-tint py-24 md:py-36">
        <div className="wrap">
          <h2 className="display max-w-[14em] text-[clamp(2.25rem,4.6vw,4rem)] text-navy">Start free. Pay only if it helps.</h2>
          <div className="mt-12">
            <Plans />
          </div>
        </div>
      </section>
      <section className="py-24 md:py-36">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div>
            <h2 className="display text-[clamp(2.25rem,4.6vw,4rem)] text-navy">Questions, answered.</h2>
            <p className="mt-5 text-lg text-ink/80">
              Something else?{' '}
              <Link to="/contact" className="link">
                Write to us
              </Link>
            </p>
          </div>
          <Faq items={appFaq} />
        </div>
      </section>
      <Closing />
    </>
  )
}
