import { Link } from 'react-router'
import PageHero from '@/components/PageHero'

export default function NotFound() {
  return (
    <PageHero title="This page is not in the syllabus.">
      <p>The link may be old or mistyped.</p>
      <Link to="/" className="btn-amber mt-8">
        Go to the home page
      </Link>
    </PageHero>
  )
}
