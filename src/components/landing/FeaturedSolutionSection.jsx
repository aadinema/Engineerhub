import { Link } from 'react-router-dom'

const FeaturedSolutionSection = () => {
  return (
    <section className="bg-muted/50 border-y border-border/60 bt-fade-up">
      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="rounded-2xl bg-card border border-border p-8 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Featured Solution</p>
            <h3 className="text-3xl font-bold tracking-tight mb-4">Easysoft ERP</h3>
            <p className="text-muted-foreground mb-6">
              Our flagship enterprise resource planning system built for complex business operations. Manage inventory,
              sales, accounting, and customer relationships in one unified platform.
            </p>
            <Link
              to="/contact"
              className="inline-flex px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              Request Demo
            </Link>
          </div>
          <div className="rounded-xl border border-border bg-muted/60 p-6">
            <p className="text-sm font-semibold mb-4">Dashboard</p>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg bg-background p-4 border border-border">
                <p className="text-xs text-muted-foreground">Orders</p>
                <p className="text-xl font-bold">142</p>
              </div>
              <div className="rounded-lg bg-background p-4 border border-border">
                <p className="text-xs text-muted-foreground">Customers</p>
                <p className="text-xl font-bold">1,847</p>
              </div>
              <div className="rounded-lg bg-background p-4 border border-border">
                <p className="text-xs text-muted-foreground">Revenue</p>
                <p className="text-xl font-bold">$47.8k</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedSolutionSection
