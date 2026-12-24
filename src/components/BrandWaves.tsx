import GradientWaves from '@/components/GradientWaves'

const phone = window.matchMedia('(max-width: 767px)').matches

/** The moving background behind page headings, in the logo's blues */
export default function BrandWaves() {
  return (
    <div className="absolute inset-0 -z-10">
      <GradientWaves
        horizonColor="#0a3fd0"
        waveColor="#3f8cff"
        crestColor="#d6e8ff"
        speed={0.3}
        amplitude={2.5}
        relief={1}
        lightAngle={120}
        sheen={0.25}
        brightness={1.35}
        grain={0.12}
        quality={phone ? 'low' : 'medium'}
        dpr={1}
        mouseInteraction
        swellOnClick
      />
      {/* Keeps headings readable whatever the waves are doing */}
      <div className="absolute inset-0 bg-night/50 lg:bg-transparent lg:bg-linear-to-r lg:from-night/80 lg:via-night/40 lg:to-transparent" />
    </div>
  )
}
