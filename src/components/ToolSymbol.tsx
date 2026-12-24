import { motion, useReducedMotion } from 'motion/react'

/** tint: soft shape printed slightly off-register. line: navy drawing. accent: the one amber detail. */
const symbols = {
  // An open book, echoing the logo, with a formula rule
  notes: {
    tint: 'M14 24c10-4 20-3 30 4v36c-10-7-20-8-30-4zM74 24c-10-4-20-3-30 4v36c10-7 20-8 30-4z',
    line: [
      'M40 24C30 17 20 16 10 20v38c10-4 20-3 30 4 10-7 20-8 30-4V20c-10-4-20-3-30 4z',
      'M40 24v38',
      'M17 30c5-1 10-1 15 2M17 39c5-1 10-1 15 2M17 48c5-1 10-1 15 2',
    ],
    accent: ['M47 43h3l3 7 5-19h8'],
  },
  // A stack of question cards
  bank: {
    tint: 'M20 30h44v38H20z',
    line: ['M12 26h44v38H12z', 'M19 26v-7h44v38h-7', 'M26 19v-7h44v38h-7'],
    accent: ['M28 40c0-8 12-8 12-1 0 5-6 5-6 10', 'M34 55v.5'],
  },
  // A stopwatch
  chapter: {
    tint: 'M44 24a23 23 0 1 1 0 46 23 23 0 0 1 0-46z',
    line: [
      'M40 21a23 23 0 1 1 0 46 23 23 0 0 1 0-46z',
      'M34 10h12M40 10v11M57 23l5-5',
      'M40 27v4M40 57v4M23 44h4M53 44h4',
    ],
    accent: ['M40 44V33M40 44l9 6'],
  },
  // A computer-based paper with one answer marked
  mock: {
    tint: 'M14 20h60v40H14z',
    line: [
      'M10 16h60v40H10z',
      'M32 56l-3 10M48 56l3 10M23 66h34',
      'M21 26h22M27 36h14M27 46h14',
      'M21 34a2 2 0 1 1 0 4 2 2 0 0 1 0-4M21 44a2 2 0 1 1 0 4 2 2 0 0 1 0-4',
      'M50 26h12v20H50z',
    ],
    accent: ['M53 36l2.5 3L60 32'],
  },
  // A calendar with exam day ringed
  planner: {
    tint: 'M16 22h52v46H16z',
    line: [
      'M12 18h52v46H12z',
      'M12 30h52M25 12v11M51 12v11',
      'M22 40h4M36 40h4M50 40h4M22 52h4M36 52h4',
    ],
    accent: ['M52 45a7 7 0 1 1 0 14 7 7 0 0 1 0-14', 'M49 52l2.5 2.5 4-5'],
  },
  // A marked paper with a seal
  solved: {
    tint: 'M22 14h40v54H22z',
    line: ['M52 38V10H16v54h22', 'M24 21h20M24 31h20M24 41h12', 'M48 58l-4 13 8-4 8 4-4-13'],
    accent: ['M52 40a10 10 0 1 1 0 20 10 10 0 0 1 0-20', 'M47.5 50l3.5 3.5 6-7'],
  },
  // A starred bookmark
  important: {
    tint: 'M24 14h36v56L42 56 24 70z',
    line: ['M20 10h36v56L38 53 20 66z'],
    accent: ['M38 20l3.7 7.6 8.3 1.2-6 5.9 1.4 8.3-7.4-3.9-7.4 3.9 1.4-8.3-6-5.9 8.3-1.2z'],
  },
  // Chapter bars under a lens
  chapters: {
    tint: 'M16 44h10v22H16zM32 32h10v34H32zM48 50h10v16H48z',
    line: ['M10 64h48', 'M14 64V44h9v20M29 64V32h9v32M44 64V52h9v12'],
    accent: ['M54 14a12 12 0 1 1 0 24 12 12 0 0 1 0-24', 'M62.5 35L71 44'],
  },
  // The strength radar from the app
  subjects: {
    tint: 'M44 14l30 50H14z',
    line: ['M40 10l30 50H10z', 'M40 43V10M40 43l30 17M40 43L10 60', 'M40 26l15 26H25z'],
    accent: ['M40 20l11 30-22-1z'],
  },
} as const

export type ToolSymbolName = keyof typeof symbols

export default function ToolSymbol({ name, className = '' }: { name: ToolSymbolName; className?: string }) {
  const reduce = useReducedMotion()
  const { tint, line, accent } = symbols[name]
  const draw = (delay: number) => ({
    variants: { hidden: { pathLength: 0, opacity: 0 }, shown: { pathLength: 1, opacity: 1 } },
    transition: { pathLength: { duration: 0.9, delay, ease: 'easeInOut' as const }, opacity: { duration: 0.01, delay } },
  })

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="4 4 74 70"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={reduce ? false : 'hidden'}
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
      className={className}
    >
      <motion.path
        d={tint}
        className="fill-[#cfe0ff]"
        variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
        transition={{ duration: 0.6, delay: 0.5 }}
      />
      {line.map((d, i) => (
        <motion.path key={d} d={d} className="stroke-navy" {...draw(i * 0.12)} />
      ))}
      {accent.map((d, i) => (
        <motion.path key={d} d={d} className="stroke-amber" strokeWidth={2.8} {...draw(0.7 + i * 0.15)} />
      ))}
    </motion.svg>
  )
}
