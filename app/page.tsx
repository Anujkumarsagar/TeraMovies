import { LoadingSpinner } from '@/components/LoadinSpinner';
import { lazy, Suspense } from 'react';


const Header = lazy(() => import('@/components/header'));
const HeroSection = lazy(() => import('@/components/hero-section'));
const DevicesSection = lazy(() => import('@/components/devices-section'));
const FaqSection = lazy(() => import('@/components/faq-section'));
const PricingSection = lazy(() => import('@/components/pricing-section'));
const Footer = lazy(() => import('@/components/footer'));
const GenresGrid = lazy(() => import('@/components/genres-grid'));

export default function Home() {
  return (
    <div className="min-h-screen mx-auto w-full bg-[#141414] text-white">
      <Suspense fallback={<LoadingSpinner />}>
        <Header />
        <main className="container mx-auto">
          <HeroSection />
          <GenresGrid/>
          <DevicesSection />
          <FaqSection />
          <PricingSection />
        </main>
        <Footer />
      </Suspense>
    </div>
  )
}
