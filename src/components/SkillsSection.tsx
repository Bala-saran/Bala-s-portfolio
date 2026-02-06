import { motion } from 'framer-motion';
import { useState, memo } from 'react';

const skillCategories = [
  {
    name: 'Frontend',
    skills: ['React', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Canva', 'Vibe Coding', 'PWA'],
  },
  {
    name: 'Backend',
    skills: ['Node.js', 'Express', 'MongoDB', 'Java Basics', 'Python', 'FastAPI', 'Firebase', 'Supabase', 'Render'],
  },
  {
    name: 'AI & Tools',
    skills: ['AI/ML', 'Prompt Engineering', 'Tableau', 'Excel', 'Git', 'Streamlit', 'Hugging Face', 'Domains Handling'],
  },
];

const SkillsSection = memo(() => {
  const [activeCategory, setActiveCategory] = useState('Frontend');

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Static background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-secondary text-muted-foreground mb-4">
            Expertise
          </span>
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
          transition={{ delay: 0.1, duration: 0.4 }}
          className="flex justify-center gap-4 mb-12"
        >
          {skillCategories.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                activeCategory === category.name
                  ? 'bg-neon-gradient text-primary-foreground glow-button'
                  : 'glass text-muted-foreground hover:text-foreground'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="relative max-w-4xl mx-auto">
          {skillCategories.map((category) => (
            <div
              key={category.name}
              className={`flex flex-wrap justify-center gap-4 transition-opacity duration-300 ${
                activeCategory === category.name ? 'block' : 'hidden'
              }`}
            >
              {category.skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.03, duration: 0.3 }}
                  className="px-6 py-3 rounded-full border border-border/50 bg-background hover:border-primary/50 hover:bg-secondary transition-all cursor-default hover:scale-105"
                >
                  <span className="text-muted-foreground hover:text-foreground transition-colors font-medium">
                    {skill}
                  </span>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

SkillsSection.displayName = 'SkillsSection';

export default SkillsSection;