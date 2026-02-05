import ParticleBackground from '@/components/ParticleBackground';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import TechStack from '@/components/TechStack';
import SelectedWorks from '@/components/SelectedWorks';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <TechStack />
        <SelectedWorks />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
