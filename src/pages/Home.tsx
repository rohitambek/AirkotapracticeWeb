import { motion } from 'motion/react'
import { Link } from 'react-router'
import { exams } from '@/data/exams'
import { SLIDE_MS, useSections } from '@/lib/useSections'
import { useMedia } from '@/lib/useMedia'
import ExamScreen from '@/sections/ExamScreen'

const ease = 'cubic-bezier(0.65, 0, 0.35, 1)'

const small = [
  ['About', '/about'],
  ['Contact', '/contact'],
  ['Privacy', '/privacy'],
  ['Terms', '/terms'],
  ['Refunds', '/refunds'],
  ['Disclaimer', '/disclaimer'],
]

/** Three exams, one full screen each. The page steps between them instead of scrolling. */
export default function Home() {
  const reduce = useMedia('(prefers-reduced-motion: reduce)')
  // Too short for a whole screen (a phone on its side, or heavy zoom): scroll normally instead
  const locked = useMedia('(min-height: 620px)')
  const { index, landed, goTo } = useSections(exams.length, { locked, instant: reduce })
  const last = index === exams.length - 1
  const next = exams[last ? 0 : index + 1]

  return (
    <div className={`bg-night text-white ${locked ? 'fixed inset-0 overflow-hidden' : ''}`}>
      <div
        className={locked ? 'h-full' : ''}
        style={
          locked
            ? { transform: `translateY(-${index * 100}%)`, transition: reduce ? 'none' : `transform ${SLIDE_MS}ms ${ease}` }
            : undefined
        }
      >
        {exams.map((exam, i) => (
          <section
            key={exam.slug}
            aria-label={exam.name}
            inert={locked && i !== index}
            className={`relative overflow-hidden ${locked ? 'h-full' : 'h-[44rem] wide:h-[42rem]'}`}
          >
            <ExamScreen
              exam={exam}
              first={i === 0}
              last={i === exams.length - 1}
              play={landed.includes(i)}
              instant={reduce || !locked}
            />
            {i === exams.length - 1 && (
              <div className="absolute inset-x-0 bottom-13 lg:bottom-6">
                <div className="wrap text-xs text-white/75 lg:flex lg:flex-col lg:items-end lg:text-sm">
                  <ul className="flex flex-wrap gap-x-2.5 sm:gap-x-4">
                    {small.map(([label, to]) => (
                      <li key={to}>
                        <Link to={to} className="inline-block py-1 underline-offset-4 hover:text-white hover:underline">
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p>Not affiliated with NTA or the State CET Cell. Check official notices for your year’s pattern.</p>
                </div>
              </div>
            )}
          </section>
        ))}
      </div>

      {locked && (
        <>
          <nav aria-label="Exams" className="absolute inset-x-0 top-21 z-10 md:top-24">
            <div className="wrap">
              <ul className="flex gap-7 border-t border-white/20 md:gap-10">
                {exams.map((exam, i) => (
                  <li key={exam.slug} className="relative">
                    <button
                      type="button"
                      aria-current={i === index}
                      onClick={() => goTo(i)}
                      className={`cursor-pointer py-3 font-semibold transition-colors duration-400 ${i === index ? 'text-white' : 'text-white/70 hover:text-white'}`}
                    >
                      {exam.name}
                    </button>
                    {i === index && (
                      <motion.span
                        layoutId="exam-tab"
                        transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
                        className="absolute inset-x-0 -top-px h-0.5 bg-amber"
                      />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 lg:bottom-7">
            <div className="wrap">
              <button
                type="button"
                onClick={() => goTo(last ? 0 : index + 1)}
                className="pointer-events-auto flex cursor-pointer items-center gap-3 py-2 font-semibold hover:text-amber"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 34 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3}
                  className={`w-5 transition-transform duration-500 motion-reduce:transition-none ${last ? 'rotate-180' : ''}`}
                >
                  <path d="M2 2l15 15L32 2" />
                </svg>
                {last ? `Back to ${next.name}` : `Next: ${next.name}`}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
