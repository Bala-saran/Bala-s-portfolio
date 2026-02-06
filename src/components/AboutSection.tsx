import { motion } from 'framer-motion';
import { MapPin, Code, Heart, Briefcase } from 'lucide-react';
import { memo } from 'react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const techStack = [
  { name: 'React', icon: '⚛️' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'MongoDB', icon: '🍃' },
  { name: 'Firebase', icon: '🔥' },
  { name: 'TypeScript', icon: '🔷' },
  { name: 'AI/ML', icon: '🤖' },
];

const hobbies = [
  { emoji: '💻', label: 'Web Dev' },
  { emoji: '🤖', label: 'AI/ML' },
  { emoji: '📊', label: 'Data' },
  { emoji: '🎨', label: 'Design' },
  { emoji: '☕', label: 'Coffee' },
  { emoji: '📚', label: 'Learning' },
];

const AboutSection = memo(() => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-secondary text-muted-foreground mb-4">
            Get to know me
          </span>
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
          {/* Bio */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 lg:col-span-2 p-8 rounded-3xl glass-card group cursor-default hover:scale-[1.02] transition-transform"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">Bio</span>
            </div>
            <p className="text-lg leading-relaxed">
              I'm a <span className="gradient-text font-semibold">pre-final year student</span> at 
              Dhirajlal Gandhi College of Technology, pursuing a degree while building 
              <span className="text-primary"> MERN Stack projects</span> and exploring 
              <span className="gradient-text font-semibold"> AI/ML technologies</span>. 
              Passionate about creating dynamic web solutions with a keen interest in full-stack development.
            </p>
          </motion.div>

          {/* Location */}
          <motion.div
            variants={itemVariants}
            className="p-6 rounded-3xl glass-card relative overflow-hidden group cursor-default hover:scale-[1.02] transition-transform"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">Location</span>
              </div>
              <p className="text-2xl font-display font-bold">Salem</p>
              <p className="text-muted-foreground">Tamil Nadu, India</p>
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div
            variants={itemVariants}
            className="p-6 rounded-3xl glass-card group cursor-default hover:scale-[1.02] transition-transform"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                <Code className="w-5 h-5 text-accent" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">Experience</span>
            </div>
            <p className="text-4xl font-display font-bold gradient-text">2+</p>
            <p className="text-muted-foreground">Years developing</p>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 p-6 rounded-3xl glass-card group cursor-default hover:scale-[1.02] transition-transform"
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
            className="md:col-span-2 p-6 rounded-3xl glass-card group cursor-default hover:scale-[1.02] transition-transform"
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
});

AboutSection.displayName = 'AboutSection';

export default AboutSection;