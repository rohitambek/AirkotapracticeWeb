import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Molecule, { type MoleculeName } from '@/components/Molecule'
import { APP_URL } from '@/lib/site'

const options: MoleculeName[] = ['dimethylphenol', 'methylbenzylAlcohol', 'phenylethanol', 'phenethylAlcohol']
const CORRECT = 2

export default function TryQuestion() {
  const [picked, setPicked] = useState<number | null>(null)
  const answered = picked !== null
  const right = picked === CORRECT

  return (
    <section id="try" className="bg-tint py-24 md:py-36">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div>
          <h2 className="display text-[clamp(2.25rem,4.6vw,4rem)] text-navy">Go on, try one.</h2>
          <p className="mt-5 max-w-[26rem] text-lg leading-relaxed text-ink/80">
            This one is from the NEET question bank: Chemistry, medium difficulty. NEET marking applies.
          </p>
          <p className="mt-8 flex items-baseline gap-3 text-navy" aria-hidden="true">
            <motion.span
              key={String(picked)}
              initial={{ y: answered ? 24 : 0, opacity: answered ? 0 : 1 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className={`display inline-block text-7xl ${!answered ? '' : right ? 'text-right-answer' : 'text-wrong-answer'}`}
            >
              {!answered ? '0' : right ? '+4' : '−1'}
            </motion.span>
            <span className="font-semibold">your score</span>
          </p>
        </div>

        <div>
          <p id="question" className="text-xl leading-relaxed font-medium text-navy md:text-2xl">
            Compound <i>A</i>, C<sub>8</sub>H<sub>10</sub>O, is found to react with NaOI (produced by reacting <i>Y</i>{' '}
            with NaOH) and yields a yellow precipitate with characteristic smell. <i>A</i> and <i>Y</i> are respectively
          </p>
          <div role="group" aria-labelledby="question" className="mt-8 grid gap-3">
            {options.map((option, i) => {
              const state = !answered ? 'open' : i === CORRECT ? 'right' : i === picked ? 'wrong' : 'rest'
              return (
                <button
                  key={option}
                  type="button"
                  aria-disabled={answered}
                  aria-pressed={i === picked}
                  onClick={() => !answered && setPicked(i)}
                  className={`flex items-center gap-5 rounded-lg border-2 bg-white px-5 py-4 text-left text-lg font-medium text-navy transition-colors duration-300 ${
                    {
                      open: 'cursor-pointer border-navy/15 hover:border-blue',
                      right: 'border-right-answer',
                      wrong: 'border-wrong-answer',
                      rest: 'border-transparent text-navy/60',
                    }[state]
                  }`}
                >
                  <span className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-current text-sm font-bold">
                    <span className={i === picked ? 'z-10 text-white' : ''}>{'ABCD'[i]}</span>
                    {i === picked && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="absolute inset-0 rounded-full bg-navy"
                      />
                    )}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-center">
                    <Molecule name={option} />
                    <span className="whitespace-nowrap">
                      and I<sub>2</sub>
                    </span>
                    {state === 'right' && <span className="text-base font-bold text-right-answer sm:ml-auto">Correct</span>}
                    {state === 'wrong' && (
                      <span className="text-base font-bold text-wrong-answer sm:ml-auto">Your answer</span>
                    )}
                  </span>
                </button>
              )
            })}
          </div>

          <div aria-live="polite" className="min-h-40 pt-6">
            <AnimatePresence>
              {answered && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <p className="leading-relaxed text-ink">
                    <strong>{right ? 'Correct, +4.' : 'Not this time, −1.'}</strong> The answer is C. NaOI forms when
                    I<sub>2</sub> reacts with NaOH, so <i>Y</i> is I<sub>2</sub>. The yellow precipitate is iodoform,
                    CHI<sub>3</sub>, which needs a CH<sub>3</sub>–CH(OH)– group. Only C has one.
                  </p>
                  <p className="mt-4 flex flex-wrap gap-x-8 gap-y-3 font-semibold text-blue">
                    <a href={APP_URL} className="underline underline-offset-4 hover:text-navy">
                      Practise more in the app
                    </a>
                    <button
                      type="button"
                      onClick={() => setPicked(null)}
                      className="cursor-pointer underline underline-offset-4 hover:text-navy"
                    >
                      Try it again
                    </button>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
