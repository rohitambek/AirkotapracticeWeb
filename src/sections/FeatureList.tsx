import ToolSymbol from '@/components/ToolSymbol'
import { features } from '@/data/features'

/** large: three across with big symbols, for the features page */
export default function FeatureList({ large = false }: { large?: boolean }) {
  return (
    <ul className={`grid border-t border-navy/20 ${large ? 'sm:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'} gap-x-12 lg:gap-x-16`}>
      {features.map(([symbol, name, body]) => (
        <li
          key={name}
          className={`border-b border-navy/20 ${large ? 'py-10' : 'grid grid-cols-[4rem_1fr] items-start gap-5 py-7'}`}
        >
          <ToolSymbol name={symbol} className={large ? 'h-28 w-auto' : 'w-16'} />
          <div className={large ? 'mt-6' : ''}>
            <h3 className="display text-2xl text-navy">{name}</h3>
            <p className="mt-2 max-w-[32rem] leading-relaxed text-ink/80">{body}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
