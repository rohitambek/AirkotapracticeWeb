import { Link } from 'react-router'
import Iridescence from '@/components/Iridescence'
import logoMask from '@/assets/brand/logo-mask.webp'
import { APP_URL, site } from '@/lib/site'

const mask = `url(${logoMask}) center / 100% 100% no-repeat`

const groups = [
  ['Exams', [['NEET (UG)', '/exams/neet'], ['JEE Main', '/exams/jee-main'], ['MHT-CET', '/exams/mht-cet']]],
  ['Practice', [['Features', '/features'], ['Pricing', '/pricing'], ['Free resources', '/resources']]],
  ['Company', [['About', '/about'], ['Contact', '/contact']]],
  ['Legal', [['Privacy', '/privacy'], ['Terms', '/terms'], ['Refunds', '/refunds'], ['Disclaimer', '/disclaimer']]],
] as const

export default function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="wrap pt-20 pb-10 md:pt-28">
        {/* The pale blue base keeps the logo legible under dark bands, or if WebGL is unavailable */}
        <div
          role="img"
          aria-label="Air Kota Practice"
          className="aspect-[1450/468] w-full max-w-[60rem] bg-[#a9cdff]"
          style={{ mask, WebkitMask: mask }}
        >
          <Iridescence color={[0.55, 0.85, 1.25]} speed={0.6} brightness={1.6} opacity={0.75} />
        </div>

        <nav aria-label="Footer" className="mt-16 grid grid-cols-2 gap-10 border-t border-white/20 pt-10 md:grid-cols-4">
          {groups.map(([title, items]) => (
            <div key={title}>
              <h2 className="font-semibold">{title}</h2>
              <ul className="mt-3 grid gap-2.5 text-white/80">
                {items.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} className="underline-offset-4 hover:text-white hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-14 grid gap-4 text-sm leading-relaxed text-white/80 md:grid-cols-[1.6fr_1fr] md:gap-12">
          <p>Air Kota Practice is not affiliated with NTA or the State CET Cell. Exam names belong to their owners.</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2 font-semibold text-white md:justify-end">
            <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-amber">
              {site.email}
            </a>
            <a href={APP_URL} className="underline underline-offset-4 hover:text-amber">
              Open the app
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
