import { Link } from 'react-router-dom'

const HeroSection = () => {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24 text-center bt-fade-up" id="top">
      <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">Trusted by industry leaders since 2001</p>
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight text-[#123246]">
        Enterprise Solutions <span className="text-primary">Spearheading Growth</span>
      </h1>
      <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
        Comprehensive ERP software, technology development, and business services that empower your operations from
        inventory to customer engagement.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to="/contact"
          className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg shadow-sm hover:bg-primary/90 hover:-translate-y-0.5 transition-all duration-300"
        >
          Schedule a Call
        </Link>
        <Link
          to="/contact"
          className="px-8 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/80 transition-all duration-300 border border-border"
        >
          Request Demo
        </Link>
      </div>
    </section>
  )
}

export default HeroSection
