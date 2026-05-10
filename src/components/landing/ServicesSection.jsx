import { Link } from 'react-router-dom'
import { solutionPages } from '../../pages/Solutions/solutionsData'

const ServicesSection = ({ services }) => {
  const getSolutionLink = (title) => {
    const matched = solutionPages.find((solution) => solution.title === title)
    return matched ? `/solutions/${matched.slug}` : '/contact'
  }

  return (
    <section className="container mx-auto px-4 py-16 md:py-24 bt-fade-in" id="services">
      <div className="mb-12 text-center">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Your Partner at Every Turn</p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Core Expertise</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <article
            key={service.title}
            className="rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 bt-scale-in"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">{service.subtitle}</p>
            <h3 className="text-2xl font-bold tracking-tight mb-3">{service.title}</h3>
            <p className="text-sm text-muted-foreground mb-5">{service.description}</p>
            <ul className="space-y-2 mb-6">
              {service.features.map((feature) => (
                <li key={feature} className="text-sm text-foreground/90">
                  {feature}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mb-5">
              {service.stats.map((stat) => (
                <span key={stat} className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground">
                  {stat}
                </span>
              ))}
            </div>
            <Link to={getSolutionLink(service.title)} className="inline-flex text-sm font-semibold text-primary hover:underline">
              {service.cta}
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection
