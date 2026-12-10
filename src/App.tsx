import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PropertiesSection } from './components/PropertiesSection';
import { LicensingSection } from './components/LicensingSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0c121a] text-[#f4f6f9] flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <PropertiesSection />
        <LicensingSection />
        <CaseStudiesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
