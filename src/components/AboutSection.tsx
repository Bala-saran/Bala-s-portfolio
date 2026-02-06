import { motion, Variants } from 'framer-motion';
import { MapPin, Code, Heart, Briefcase } from 'lucide-react';

const AboutSection = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    },
  };

  const techStack = [
    { name: 'React', icon: '⚛️' },
    { name: 'TypeScript', icon: '🔷' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'Python', icon: '🐍' },
    { name: 'Figma', icon: '🎨' },
    { name: 'AWS', icon: '☁️' },
  ];

  const hobbies = [
    { emoji: '🎮', label: 'Gaming' },
    { emoji: '📚', label: 'Reading' },
    { emoji: '🎵', label: 'Music' },
    { emoji: '✈️', label: 'Travel' },
    { emoji: '☕', label: 'Coffee' },
    { emoji: '🏃', label: 'Running' },
  ];

  return (
    <section id="about" className="py-24 relative">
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
            Get to know me
          </motion.span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A glimpse into who I am beyond the code
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto"
        >
          {/* Bio - Large box spanning 2 columns */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="md:col-span-2 lg:col-span-2 p-8 rounded-3xl glass-card group cursor-default"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">Bio</span>
            </div>
            <p className="text-lg leading-relaxed">
              I'm a <span className="gradient-text font-semibold">passionate developer</span> with 
              5+ years of experience crafting <span className="text-primary">digital experiences</span> that 
              blend stunning visuals with <span className="gradient-text font-semibold">seamless functionality</span>. 
              I believe in writing clean, maintainable code and pushing the boundaries of what's possible on the web.
            </p>
          </motion.div>

          {/* Location */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="p-6 rounded-3xl glass-card relative overflow-hidden group cursor-default"
          >
            {/* Stylized map background */}
            <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill='none' stroke='%23ffffff' stroke-width='0.5' d='M10 30 Q 30 10 50 30 T 90 30 M10 50 Q 30 30 50 50 T 90 50 M10 70 Q 30 50 50 70 T 90 70'/%3E%3C/svg%3E")`,
                backgroundSize: '100px 100px',
              }} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">Location</span>
              </div>
              <p className="text-2xl font-display font-bold">San Francisco</p>
              <p className="text-muted-foreground">California, USA</p>
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="p-6 rounded-3xl glass-card group cursor-default"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                <Code className="w-5 h-5 text-accent" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">Experience</span>
            </div>
            <p className="text-4xl font-display font-bold gradient-text">5+</p>
            <p className="text-muted-foreground">Years of coding</p>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="md:col-span-2 p-6 rounded-3xl glass-card group cursor-default"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <span className="text-lg">⚡</span>
              </div>
              <span className="text-sm font-medium text-muted-foreground">Current Stack</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {techStack.map((tech) => (
                <div 
                  key={tech.name}
                  className="flex items-center gap-2 p-2 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <span className="text-xl">{tech.icon}</span>
                  <span className="text-sm font-medium">{tech.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hobbies */}
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className="md:col-span-2 p-6 rounded-3xl glass-card group cursor-default"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                <Heart className="w-5 h-5 text-accent" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">Interests</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {hobbies.map((hobby) => (
                <div 
                  key={hobby.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <span className="text-lg">{hobby.emoji}</span>
                  <span className="text-sm font-medium">{hobby.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
