import { motion } from 'framer-motion';
import { memo } from 'react';

const technologies = [
  { name: 'React', icon: '⚛️' },
  { name: 'TypeScript', icon: '🔷' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'Python', icon: '🐍' },
  { name: 'Next.js', icon: '▲' },
  { name: 'Tailwind', icon: '🎨' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'GraphQL', icon: '◈' },
  { name: 'Docker', icon: '🐳' },
  { name: 'AWS', icon: '☁️' },
  { name: 'Figma', icon: '🎯' },
  { name: 'Git', icon: '🔀' },
];

const TechCard = memo(({ tech }: { tech: { name: string; icon: string } }) => (
  <div className="glass-card px-6 py-4 flex items-center gap-3 cursor-pointer transition-all duration-200 hover:scale-105 hover:-translate-y-1">
    <span className="text-2xl grayscale hover:grayscale-0 transition-all">
      {tech.icon}
    </span>
    <span className="font-medium text-muted-foreground hover:text-foreground transition-colors">
      {tech.name}
    </span>
  </div>
));

TechCard.displayName = 'TechCard';

const TechStack = memo(() => {
  return (
    <section id="stack" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-secondary text-muted-foreground mb-4">
            Technologies
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Tools and technologies I use to bring ideas to life
          </p>
        </motion.div>
      </div>

      {/* Marquee container */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        {/* Gradient overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* First row */}
        <div className="flex overflow-hidden mb-6">
          <div
            className="flex gap-6 animate-marquee"
            style={{ minWidth: 'max-content' }}
          >
            {[...technologies, ...technologies].map((tech, index) => (
              <TechCard key={`row1-${index}`} tech={tech} />
            ))}
          </div>
        </div>

        {/* Second row - reverse */}
        <div className="flex overflow-hidden">
          <div
            className="flex gap-6 animate-marquee"
            style={{ 
              minWidth: 'max-content',
              animationDirection: 'reverse',
              animationDuration: '40s'
            }}
          >
            {[...technologies.slice().reverse(), ...technologies.slice().reverse()].map((tech, index) => (
              <TechCard key={`row2-${index}`} tech={tech} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
});

TechStack.displayName = 'TechStack';

export default TechStack;