import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import CursorInk from '@/components/CursorInk'
import { routes } from '@/data/routes'
import About from '@/pages/About'
import Contact from '@/pages/Contact'
import ExamPage from '@/pages/ExamPage'
import Features from '@/pages/Features'
import Home from '@/pages/Home'
import Legal from '@/pages/Legal'
import NotFound from '@/pages/NotFound'
import Pricing from '@/pages/Pricing'
import Resources from '@/pages/Resources'
import Footer from '@/sections/Footer'
import Header from '@/sections/Header'

/** Updates the title and scroll position when the page changes */
function PageChange() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const path = pathname.replace(/(.)\/$/, '$1')
    const page = routes.find((r) => r.path === path)
    document.title = page?.title ?? 'Page not found | Air Kota Practice'
    if (page) document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
  }, [pathname])

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

/** The home page is a fixed screen with its own small print */
function PageFooter() {
  return useLocation().pathname === '/' ? null : <Footer />
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <PageChange />
        <a
          href="#main"
          className="sr-only z-70 bg-white px-4 py-3 font-semibold text-navy focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/exams/:slug" element={<ExamPage />} />
            <Route path="/features" element={<Features />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Legal key="privacy" doc="privacy" />} />
            <Route path="/terms" element={<Legal key="terms" doc="terms" />} />
            <Route path="/refunds" element={<Legal key="refunds" doc="refunds" />} />
            <Route path="/disclaimer" element={<Legal key="disclaimer" doc="disclaimer" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <PageFooter />
        <CursorInk />
      </MotionConfig>
    </BrowserRouter>
  )
}
