import BrandWaves from '@/components/BrandWaves'
import SplitText from '@/components/SplitText'
import phone from '@/assets/screenshots/mobile-dashboard.webp'
import { APP_URL } from '@/lib/site'

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-night text-white">
      <BrandWaves />

      <div className="wrap grid gap-14 pt-32 lg:min-h-[min(100svh,56rem)] lg:grid-cols-[1.45fr_1fr] lg:gap-8 lg:pt-36">
        <div className="self-center lg:pb-24">
          <SplitText
            tag="h1"
            text="Sit the exam before exam day."
            splitType="words, chars"
            textAlign="left"
            trigger="load"
            delay={28}
            duration={0.9}
            className="display pb-[0.2em] max-w-[9.5em] text-[clamp(3.1rem,6.8vw,6.5rem)]"
          />
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-white/90 md:text-xl">
            Timed mock tests, previous-year questions from 2000 to 2026 and formula notes for JEE Main, NEET (UG) and{' '}
            <span className="whitespace-nowrap">MHT-CET.</span>
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a href={APP_URL} className="btn-amber">
              Start free
            </a>
            <a href="#try" className="font-semibold underline decoration-white/40 underline-offset-8 hover:decoration-white">
              Try one question first
            </a>
          </div>
        </div>

        <div className="relative h-[27rem] sm:h-[34rem] lg:h-auto">
          <img
            src={phone}
            alt="The Air Kota Practice home screen on a phone, with NEET (UG) selected and an unfinished mock test ready to resume"
            width={492}
            height={900}
            fetchPriority="high"
            className="absolute top-0 -right-14 w-[21rem] max-w-none rotate-[7deg] rounded-[2.4rem] border-[10px] border-[#01052b] shadow-[0_40px_80px_-20px_rgb(0_4_40/0.8)] sm:right-0 sm:w-[25rem] lg:top-6 lg:-right-28 lg:w-[29rem]"
          />
        </div>
      </div>
    </section>
  )
}
