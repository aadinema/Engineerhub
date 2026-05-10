import { Link } from 'react-router-dom'

const IndustriesSection = ({ industries }) => {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24 bt-fade-in" id="industries">
      <div className="mb-10 text-center">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Serving Your Industry</p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Core Expertise</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {industries.map((industry) => (
          <article key={industry.title} className="rounded-xl border border-border p-6 bg-card">
            <h3 className="font-bold text-lg mb-3">{industry.title}</h3>
            <p className="text-sm text-muted-foreground">{industry.description}</p>
          </article>
        ))}
      </div>
      <div className="text-center mt-10 text-muted-foreground">
        <p>Don&apos;t see your industry? We&apos;re expanding our solutions to serve more sectors.</p>
        <Link to="/contact" className="inline-block mt-3 text-primary font-semibold hover:underline">
          Contact us to discuss your needs
        </Link>
      </div>
    </section>
  )
}

export default IndustriesSection
