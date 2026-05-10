import ContactFormSection from '../../components/landing/ContactFormSection'
import FeaturedSolutionSection from '../../components/landing/FeaturedSolutionSection'
import FinalCTASection from '../../components/landing/FinalCTASection'
import HeroSection from '../../components/landing/HeroSection'
import IndustriesSection from '../../components/landing/IndustriesSection'
import MetricsSection from '../../components/landing/MetricsSection'
import RevealOnScroll from '../../components/landing/RevealOnScroll'
import ServicesSection from '../../components/landing/ServicesSection'
import { demoHighlights, industryUseCases, services, trustMetrics } from './homeData'

const Home = () => {
  return (
    <main className="pt-24">
      <HeroSection />
      <RevealOnScroll>
        <MetricsSection metrics={trustMetrics} />
      </RevealOnScroll>
      <RevealOnScroll delayClass="delay-100">
        <ServicesSection services={services} />
      </RevealOnScroll>
      <RevealOnScroll delayClass="delay-100">
        <FeaturedSolutionSection />
      </RevealOnScroll>
      <RevealOnScroll delayClass="delay-100">
        <IndustriesSection industries={industryUseCases} />
      </RevealOnScroll>
      <RevealOnScroll delayClass="delay-150">
        <FinalCTASection highlights={demoHighlights} />
      </RevealOnScroll>
      <RevealOnScroll delayClass="delay-150">
        <ContactFormSection />
      </RevealOnScroll>
    </main>
  )
}

export default Home

