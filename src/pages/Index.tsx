import ParticleBackground from '@/components/ParticleBackground';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProfileShowcase from '@/components/ProfileShowcase';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import TechStack from '@/components/TechStack';
import FeaturedProjects from '@/components/FeaturedProjects';
import AchievementsSection from '@/components/AchievementsSection';
import ContactFooter from '@/components/ContactFooter';

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <ProfileShowcase 
          imageSrc="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
          name="John Doe"
          title="Creative Developer & Designer"
        />
        <AboutSection />
        <SkillsSection />
        <TechStack />
        <FeaturedProjects />
        <AchievementsSection />
        <ContactFooter />
      </main>
    </div>
  );
};

export default Index;
