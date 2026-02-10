import './App.css'
import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { PricingSection, TestimonialsSection } from "@/components/landing/PricingSection";
import { CTASection, FooterSection } from "@/components/landing/FooterSection";

function App() {

  return (
    <div style={{ background: 'rgb(17, 17, 19)', minHeight: '100vh' }}>
      <Header />
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
      <FooterSection />
    </div>
  )
}

export default App
