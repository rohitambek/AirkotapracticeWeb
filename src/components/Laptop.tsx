import type { CSSProperties } from 'react'
import { motion, useTransform, type MotionValue } from 'motion/react'
import mark from '@/assets/brand/mark-light.webp'

type Props = {
  src: string
  alt: string
  /** 0 is closed, 1 is open and zoomed in */
  progress: MotionValue<number>
}

const flat: CSSProperties = { transformStyle: 'preserve-3d' }
const hidden: CSSProperties = { backfaceVisibility: 'hidden' }

/** A CSS 3D laptop. Pose follows a React Bits Center Stage shot: black, open 110 degrees, unfold then zoom. */
export default function Laptop({ src, alt, progress }: Props) {
  // -90 lies shut on the keyboard, 20 leans back to a 110 degree opening
  const lid = useTransform(progress, [0, 0.6], [-88, 20])
  const turn = useTransform(progress, [0, 0.6, 1], [-34, -18, -6])
  const tip = useTransform(progress, [0, 0.6, 1], [-24, -14, -9])
  const scale = useTransform(progress, [0, 0.6, 1], [0.74, 0.86, 1])
  const y = useTransform(progress, [0, 0.6], ['-22%', '0%'])
  const glow = useTransform(progress, [0.2, 0.6], [0, 1])

  return (
    <div className="mx-auto w-(--w) [perspective:calc(var(--w)*2.4)]" style={{ '--w': 'min(84vw, 62rem, 96svh)' } as CSSProperties}>
      <motion.div style={{ ...flat, rotateX: tip, rotateY: turn, scale, y }}>
        <motion.div className="relative origin-bottom" style={{ ...flat, rotateX: lid }}>
          {/* Screen */}
          <div className="rounded-t-[calc(var(--w)*0.022)] border border-white/15 bg-[#050507] p-[calc(var(--w)*0.018)] pb-[calc(var(--w)*0.03)]" style={hidden}>
            <motion.img src={src} alt={alt} width={1232} height={726} style={{ opacity: glow }} className="w-full rounded-[calc(var(--w)*0.006)]" />
          </div>
          {/* Back of the lid, seen while it is shut */}
          <div
            aria-hidden="true"
            className="absolute inset-0 grid place-items-center rounded-t-[calc(var(--w)*0.022)] border border-white/15 bg-linear-to-br from-[#2b2c33] to-[#101116]"
            style={{ ...hidden, transform: 'rotateY(180deg) translateZ(1px)' }}
          >
            <img src={mark} alt="" className="w-[14%] rotate-180 opacity-80" />
          </div>
        </motion.div>

        {/* Keyboard deck */}
        <div
          aria-hidden="true"
          className="absolute top-full left-0 h-[calc(var(--w)*0.62)] w-full origin-top rounded-b-[calc(var(--w)*0.022)] border border-white/20 bg-linear-to-b from-[#2a2c35] to-[#43454f]"
          style={{ ...flat, transform: 'rotateX(90deg)' }}
        >
          <div className="mx-auto mt-[5%] h-[48%] w-[86%] rounded-[calc(var(--w)*0.008)] bg-[#0b0b0e] bg-[linear-gradient(90deg,#0b0b0e_12%,transparent_12%),linear-gradient(#0b0b0e_14%,#222329_14%)] bg-[length:calc(100%/14)_100%,100%_calc(100%/6)]" />
          <div className="mx-auto mt-[4%] h-[31%] w-[38%] rounded-[calc(var(--w)*0.01)] border border-white/10 bg-[#363842]" />
          {/* Front edge */}
          <div
            className="absolute bottom-0 left-0 h-[calc(var(--w)*0.016)] w-full origin-bottom rounded-[calc(var(--w)*0.006)] bg-linear-to-r from-[#17181d] via-[#7b7e8c] to-[#17181d]"
            style={{ transform: 'rotateX(90deg)' }}
          />
        </div>
      </motion.div>
    </div>
  )
}
