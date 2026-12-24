import PageHero from '@/components/PageHero'
import Closing from '@/sections/Closing'
import AppGallery from '@/sections/AppGallery'
import FeatureList from '@/sections/FeatureList'
import HowItWorks from '@/sections/HowItWorks'
import MockTest from '@/sections/MockTest'
import Revise from '@/sections/Revise'

export default function Features() {
  return (
    <>
      <PageHero title="Nine tools for one job: a better score.">
        <p>Everything sits in the same account, so a wrong answer in a mock leads straight back to the chapter behind it.</p>
      </PageHero>
      <section className="py-20 md:py-28">
        <div className="wrap">
          <FeatureList large />
        </div>
      </section>
      <AppGallery />
      <MockTest />
      <Revise />
      <HowItWorks />
      <Closing />
    </>
  )
}
