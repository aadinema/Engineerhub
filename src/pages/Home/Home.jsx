import React from 'react'
import Header from '../../components/header'

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 container mx-auto px-4">
        {/* Hero section or other content will go here */}
        <section className="py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Building the Future of <span className="text-primary">Engineering</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            A comprehensive platform designed for modern engineering teams to collaborate, innovate, and deliver faster.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg shadow-lg hover:bg-primary/90 hover:-translate-y-0.5 transition-all">
              Get Started
            </button>
            <button className="px-8 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/80 transition-all border border-border">
              Learn More
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Home

