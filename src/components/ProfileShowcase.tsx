import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Download } from 'lucide-react';

interface ProfileShowcaseProps {
  imageSrc?: string;
  name?: string;
  title?: string;
}

const ProfileShowcase = ({ 
  imageSrc = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  name = "John Doe",
  title = "Creative Developer"
}: ProfileShowcaseProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 20, stiffness: 300 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    mouseX.set((e.clientX - centerX) / rect.width);
    mouseY.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background that matches the profile image */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center blur-3xl scale-110 opacity-30"
          style={{ backgroundImage: `url(${imageSrc})` }}
        />
        <div className="absolute inset-0 bg-background/70" />
      </div>

      {/* Subtle radial glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[500px] bg-gradient-radial from-primary/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ 
            type: 'spring',
            stiffness: 100,
            damping: 15,
            duration: 0.8
          }}
          className="flex flex-col items-center"
        >
          {/* Profile Image Container - No border */}
          <motion.div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
              perspective: 1000,
            }}
            whileHover="hover"
            className="relative cursor-pointer"
          >
            {/* Soft ambient shadow */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="absolute -inset-6 rounded-[50px] blur-3xl bg-foreground/5"
            />
            
            {/* Image container - clean, no border */}
            <div 
              className="relative w-72 h-72 md:w-96 md:h-96 overflow-hidden rounded-[35px] shadow-2xl"
            >
              <motion.img
                src={imageSrc}
                alt={name}
                className="w-full h-full object-cover object-top"
                variants={{
                  hover: { scale: 1.05 }
                }}
                transition={{ duration: 0.4 }}
              />
              
              {/* Subtle bottom fade */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />

              {/* Status Indicator */}
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [1, 0.8, 1]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full glass"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary)/0.8)]" />
                <span className="text-xs font-medium text-foreground/80">Available</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Name and Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-center mt-8"
          >
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-2">{name}</h3>
            <p className="text-muted-foreground gradient-text font-medium">{title}</p>
          </motion.div>

          {/* Resume Button */}
          <motion.a
            href="/resume.pdf"
            download="Balasaran_Resume.pdf"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full font-display font-medium text-foreground border border-primary/50 hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/30"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProfileShowcase;
