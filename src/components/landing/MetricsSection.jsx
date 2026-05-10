const MetricsSection = ({ metrics }) => {
  return (
    <section className="border-y border-border/60 bg-muted/40">
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {metrics.map((metric) => (
          <div key={metric.label} className="text-center">
            <p className="text-3xl font-bold tracking-tight">{metric.value}</p>
            <p className="text-sm text-muted-foreground mt-1">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default MetricsSection
