import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';

const skillCategories = [
  {
    name: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vue.js', 'Three.js'],
  },
  {
    name: 'Backend',
    skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'GraphQL', 'Redis', 'Docker'],
  },
  {
    name: 'Tools',
    skills: ['Git', 'Figma', 'VS Code', 'AWS', 'Vercel', 'Linux', 'CI/CD'],
  },
];

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState('Frontend');
  const containerRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
      </motion.div>

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-secondary text-muted-foreground mb-4"
          >
            Expertise
          </motion.span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Technologies I work with to bring ideas to life
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex justify-center gap-4 mb-12"
        >
          {skillCategories.map((category) => (
            <motion.button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.name
                  ? 'bg-neon-gradient text-primary-foreground glow-button'
                  : 'glass text-muted-foreground hover:text-foreground'
              }`}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid with Spotlight */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative max-w-4xl mx-auto"
        >
          {/* Spotlight effect */}
          <motion.div
            className="absolute pointer-events-none rounded-full blur-3xl opacity-20"
            style={{
              width: 300,
              height: 300,
              background: 'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)',
              x: useSpring(useTransform(mouseX, (x) => x - 150), { damping: 30, stiffness: 200 }),
              y: useSpring(useTransform(mouseY, (y) => y - 150), { damping: 30, stiffness: 200 }),
            }}
          />

          {skillCategories.map((category) => (
            <motion.div
              key={category.name}
              initial={false}
              animate={{
                opacity: activeCategory === category.name ? 1 : 0,
                y: activeCategory === category.name ? 0 : 20,
                display: activeCategory === category.name ? 'flex' : 'none',
              }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap justify-center gap-4"
            >
              {category.skills.map((skill, index) => (
                <SkillTag key={skill} skill={skill} index={index} />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SkillTag = ({ skill, index }: { skill: string; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ scale: 1.1, y: -5 }}
      className="group relative"
    >
      {/* Glow effect on hover */}
      <div className="absolute -inset-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md bg-gradient-to-r from-primary via-accent to-primary" />
      
      <motion.div
        animate={{ y: [0, -3, 0] }}
        transition={{ 
          duration: 3 + index * 0.2, 
          repeat: Infinity, 
          ease: 'easeInOut',
          delay: index * 0.1
        }}
        className="relative px-6 py-3 rounded-full border border-border/50 bg-background group-hover:border-primary/50 group-hover:bg-secondary transition-all duration-300 cursor-default"
      >
        <span className="text-muted-foreground group-hover:text-foreground transition-colors font-medium">
          {skill}
        </span>
      </motion.div>
    </motion.div>
  );
};

export default SkillsSection;
