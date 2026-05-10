import { Link } from 'react-router-dom'

const FinalCTASection = ({ highlights }) => {
  return (
    <section className="bg-muted/50 border-y border-border/60 bt-fade-up">
      <div className="container mx-auto px-4 py-16 md:py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Ready to Transform Your Business?</h2>
        <p className="max-w-2xl mx-auto text-muted-foreground mb-8">
          Schedule a personalized demo and discover how Braintree&apos;s solutions can streamline your operations, boost
          productivity, and drive growth.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {highlights.map((item) => (
            <span key={item} className="px-4 py-2 rounded-full bg-background border border-border text-sm">
              {item}
            </span>
          ))}
        </div>
        <Link
          to="/contact"
          className="inline-flex px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
        >
          Get Started Today
        </Link>
      </div>
    </section>
  )
}

export default FinalCTASection
