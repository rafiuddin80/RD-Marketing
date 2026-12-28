import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function LegalPage({ title, sections }) {
  useEffect(() => {
    const previous = document.title
    document.title = `${title} | RD Marketing`
    window.scrollTo(0, 0)
    return () => {
      document.title = previous
    }
  }, [title])

  return (
    <main className="min-h-screen px-6 sm:px-10 py-16 sm:py-24">
      <div className="max-w-2xl mx-auto">
        <Link to="/" className="lift-on-hover inline-flex items-center gap-2 text-sm font-medium text-primary-dark">
          <ArrowLeft className="h-4 w-4" /> Back to RD Marketing
        </Link>
        <h1 className="h-section mt-8 mb-12">{title}</h1>
        <div className="space-y-10">
          {sections.map(({ heading, text }) => (
            <section key={heading}>
              <h2 className="font-display font-bold text-xl mb-3">{heading}</h2>
              <p className="text-muted leading-relaxed">{text}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
