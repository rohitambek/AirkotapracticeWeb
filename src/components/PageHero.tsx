import type { ReactNode } from 'react'
import BrandWaves from '@/components/BrandWaves'
import SplitText from '@/components/SplitText'

export default function PageHero({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-night text-white">
      <BrandWaves />
      <div className="wrap pt-36 pb-16 md:pt-48 md:pb-24">
        <SplitText
          key={title}
          tag="h1"
          text={title}
          splitType="words"
          textAlign="left"
          trigger="load"
          delay={70}
          duration={0.9}
          className="display pb-[0.2em] max-w-[14em] text-[clamp(2.6rem,6vw,5.25rem)]"
        />
        {children && <div className="mt-4 max-w-[38rem] text-lg leading-relaxed text-white/85 md:text-xl">{children}</div>}
      </div>
    </section>
  )
}
