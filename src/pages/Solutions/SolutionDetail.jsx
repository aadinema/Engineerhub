import { Link, Navigate, useParams } from 'react-router-dom'
import { findSolutionBySlug } from './solutionsData'

const SolutionDetail = () => {
  const { slug } = useParams()
  const solution = findSolutionBySlug(slug)

  if (!solution) {
    return <Navigate to="/" replace />
  }

  return (
    <section className="container mx-auto px-4 pt-28 pb-16 md:pb-24">
      <div className="max-w-4xl">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">{solution.subtitle}</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">{solution.title}</h1>
        <p className="text-lg text-muted-foreground mb-10">{solution.hero}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        {solution.features.map((feature) => (
          <article key={feature} className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <h3 className="font-semibold text-lg mb-2">{feature}</h3>
            <p className="text-sm text-muted-foreground">
              Designed to provide measurable outcomes and consistent operational efficiency.
            </p>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mb-10">
        {solution.stats.map((stat) => (
          <span key={stat} className="px-4 py-2 rounded-full border border-border bg-background text-sm">
            {stat}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-4">
        <Link
          to="/contact"
          className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
        >
          Request Demo
        </Link>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-border font-semibold hover:bg-muted transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </section>
  )
}

export default SolutionDetail
