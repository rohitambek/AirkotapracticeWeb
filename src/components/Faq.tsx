export type FaqItem = readonly [question: string, answer: string]

export default function Faq({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="border-t border-navy/20">
      {items.map(([q, a]) => (
        <details key={q} className="group border-b border-navy/20">
          <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 text-lg font-semibold text-navy marker:content-none hover:text-blue">
            {q}
            <span aria-hidden="true" className="text-2xl leading-none font-normal text-blue transition-transform duration-300 group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="max-w-[42rem] pb-6 leading-relaxed text-ink/80">{a}</p>
        </details>
      ))}
    </div>
  )
}
