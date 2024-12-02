import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CategoriesSection } from "@/components/categories-section"
import { DevicesSection } from "@/components/devices-section"
import { FaqSection } from "@/components/faq-section"
import { PricingSection } from "@/components/pricing-section"
import { Footer } from "@/components/footer"
import { GenresGrid } from "@/components/genres-grid"

export default function Home() {
  return (
    <div className="min-h-screen mx-auto w-full bg-[#141414] text-white">
      <Header />
      <main className="container mx-auto">
        <HeroSection />
        {/* <CategoriesSection /> */}

        <GenresGrid/>
        <DevicesSection />
        <FaqSection />
        <PricingSection />
      </main>
      <Footer />
    </div>
  )
}

