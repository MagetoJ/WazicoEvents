import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { ServicesSection } from '@/components/services-section';
import { Gallery } from '@/components/gallery';
import { SignatureDishes } from '@/components/signature-dishes';
import { ProcessTimeline } from '@/components/process-timeline';
import { Testimonials } from '@/components/testimonials';
import { MenuBuilder } from '@/components/menu-builder';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <Gallery />
        <SignatureDishes />
        <ProcessTimeline />
        <Testimonials />
        <MenuBuilder />
      </main>
      <Footer />
    </>
  );
}
