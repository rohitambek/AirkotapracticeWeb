import { Link } from 'react-router'
import Faq, { type FaqItem } from '@/components/Faq'
import PageHero from '@/components/PageHero'
import { appFaq } from '@/data/faq'
import Closing from '@/sections/Closing'
import Plans from '@/sections/Plans'

const faq: FaqItem[] = [
  ['Do I need a card to start?', 'No. The free account needs no payment details.'],
  ['Does one plan cover all three exams?', 'You can switch between NEET, JEE Main and MHT-CET inside one account.'],
  ['What does Pro add?', 'It removes the limits: unlimited full mocks and the whole question bank, with step-by-step solutions.'],
]

export default function Pricing() {
  return (
    <>
      <PageHero title="Free to start, simple to upgrade.">
        <p>Use the free account for as long as you like. Move to Pro when you want more mocks.</p>
      </PageHero>
      <section className="py-20 md:py-28">
        <div className="wrap">
          <Plans />
          <p className="mt-8 text-ink/80">
            Read the{' '}
            <Link to="/refunds" className="link">
              refund and cancellation terms
            </Link>{' '}
            before you pay.
          </p>
        </div>
      </section>
      <section className="bg-tint py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <h2 className="display text-[clamp(2rem,3.6vw,3.1rem)] text-navy">About paying</h2>
          <Faq items={faq} />
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <h2 className="display text-[clamp(2rem,3.6vw,3.1rem)] text-navy">About the app</h2>
          <Faq items={appFaq} />
        </div>
      </section>
      <Closing />
    </>
  )
}
