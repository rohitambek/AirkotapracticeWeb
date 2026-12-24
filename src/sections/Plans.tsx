import { APP_URL, site } from '@/lib/site'

const free = ['All three exams', 'Formula notes', 'Chapter tests', 'Question bank and full mocks, with limits']
const pro = [
  'Everything in Free',
  'Unlimited full mock tests',
  'The whole question bank, 2000 to 2026',
  'Step-by-step solutions',
]

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 grid gap-3">
      {items.map((item) => (
        <li key={item} className="border-t border-current/15 pt-3">
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function Plans() {
  return (
    <div className="grid lg:grid-cols-[1fr_1.35fr]">
      <div className="border-2 border-navy/15 p-7 text-navy max-lg:rounded-t-xl max-lg:border-b-0 md:p-10 lg:my-8 lg:rounded-l-xl lg:border-r-0">
        <h3 className="text-xl font-bold">Free</h3>
        <p className="display mt-3 text-5xl">₹0</p>
        <p className="mt-2 text-ink/80">No payment needed to start.</p>
        <List items={free} />
        <a href={APP_URL} className="link mt-8 inline-block">
          Create a free account
        </a>
      </div>
      <div className="bg-night p-7 text-white max-lg:rounded-b-xl md:p-10 lg:rounded-xl">
        <h3 className="text-xl font-bold">Pro</h3>
        <p className="display mt-3 text-6xl">{site.proPrice ?? 'Price coming soon'}</p>
        <p className="mt-2 text-white/80">{site.proValidity ?? 'Ask us how long a pass lasts before you pay.'}</p>
        <List items={pro} />
        <a href={APP_URL} className="btn-amber mt-8">
          Start free, upgrade later
        </a>
      </div>
    </div>
  )
}
