import { lazy, Suspense, memo } from 'react';
import ParticleBackground from '@/components/ParticleBackground';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProfileShowcase from '@/components/ProfileShowcase';

// Lazy load below-the-fold components
const AboutSection = lazy(() => import('@/components/AboutSection'));
const SkillsSection = lazy(() => import('@/components/SkillsSection'));
const TechStack = lazy(() => import('@/components/TechStack'));
const FeaturedProjects = lazy(() => import('@/components/FeaturedProjects'));
const AchievementsSection = lazy(() => import('@/components/AchievementsSection'));
const ContactFooter = lazy(() => import('@/components/ContactFooter'));

// Loading placeholder
const SectionLoader = memo(() => (
  <div className="min-h-[400px] flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
));

SectionLoader.displayName = 'SectionLoader';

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
        <Suspense fallback={<SectionLoader />}>
          <AboutSection />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <SkillsSection />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <TechStack />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <FeaturedProjects />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <AchievementsSection />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <ContactFooter />
        </Suspense>
      </main>
    </div>
  );
};

export default Index;