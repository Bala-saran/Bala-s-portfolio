import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';
import { Github, Linkedin, Twitter, Mail, Check, Copy, Send } from 'lucide-react';

const ContactFooter = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [focused, setFocused] = useState<string | null>(null);

  const copyEmail = () => {
    navigator.clipboard.writeText('balasaranmernstack@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all fields');
      return;
    }
    const whatsappMessage = `Name: ${encodeURIComponent(formData.name)}%0AEmail: ${encodeURIComponent(formData.email)}%0AMessage: ${encodeURIComponent(formData.message)}`;
    window.open(`https://wa.me/916381775282?text=${whatsappMessage}`, '_blank');
    setFormData({ name: '', email: '', message: '' });
  };

  const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com/Bala-saran' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/%CA%99%E1%B4%80%CA%9F%E1%B4%80%EA%9C%B1%E1%B4%80%CA%80%E1%B4%80%C9%B4-%E1%B4%A0-380523309' },
    { name: 'Twitter', icon: Twitter, url: 'https://x.com/BalaSaran07?t=vCNoUIDbJKxHJKfllGMyhQ&s=09' },
    { name: 'Email', icon: Mail, url: 'mailto:balasaranmernstack@gmail.com' },
  ];

  return (
    <section id="contact" className="py-32 relative bg-secondary/30">
      {/* Subtle gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-secondary text-muted-foreground mb-6"
          >
            Get In Touch
          </motion.span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            Let's Build
            <br />
            <span className="gradient-text-animated">Something Together</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Have a project in mind? I'd love to hear about it.
          </p>
        </motion.div>

        {/* Copy Email Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex justify-center mb-12"
        >
          <motion.button
            onClick={copyEmail}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 px-6 py-3 rounded-full glass hover:bg-secondary/50 transition-all group"
          >
          {copied ? (
              <>
                <Check className="w-5 h-5 text-primary" />
                <span className="font-medium text-primary">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                <span className="font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  balasaranmernstack@gmail.com
                </span>
              </>
            )}
          </motion.button>
        </motion.div>

        {/* Social Links with Magnetic Effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex justify-center gap-6 mb-20"
        >
          {socialLinks.map((social, index) => (
            <MagneticButton key={social.name} social={social} index={index} />
          ))}
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="max-w-xl mx-auto"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Name Field */}
            <div className="relative">
              <motion.label
                animate={{
                  y: focused === 'name' || formData.name ? -28 : 0,
                  scale: focused === 'name' || formData.name ? 0.85 : 1,
                  color: focused === 'name' ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
                }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 top-4 origin-left pointer-events-none font-medium"
              >
                Name
              </motion.label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
                className="w-full bg-transparent border-b-2 border-border focus:border-primary py-4 outline-none transition-colors text-foreground text-lg"
              />
            </div>

            {/* Email Field */}
            <div className="relative">
              <motion.label
                animate={{
                  y: focused === 'email' || formData.email ? -28 : 0,
                  scale: focused === 'email' || formData.email ? 0.85 : 1,
                  color: focused === 'email' ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
                }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 top-4 origin-left pointer-events-none font-medium"
              >
                Email
              </motion.label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
                className="w-full bg-transparent border-b-2 border-border focus:border-primary py-4 outline-none transition-colors text-foreground text-lg"
              />
            </div>

            {/* Message Field */}
            <div className="relative">
              <motion.label
                animate={{
                  y: focused === 'message' || formData.message ? -28 : 0,
                  scale: focused === 'message' || formData.message ? 0.85 : 1,
                  color: focused === 'message' ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
                }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 top-4 origin-left pointer-events-none font-medium"
              >
                Message
              </motion.label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
                rows={4}
                className="w-full bg-transparent border-b-2 border-border focus:border-primary py-4 outline-none transition-colors text-foreground text-lg resize-none"
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-xl font-display font-medium text-primary-foreground glow-button overflow-hidden relative group"
            >
              <div className="absolute inset-0 bg-neon-gradient" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                Send Message
                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
            </motion.button>
          </form>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-24 pt-8 border-t border-border/30 text-center"
        >
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Balasaran V. Crafted with passion and lots of Creatives 
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const MagneticButton = ({ 
  social, 
  index 
}: { 
  social: { name: string; icon: any; url: string }; 
  index: number 
}) => {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 300 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    mouseX.set(distanceX * 0.3);
    mouseY.set(distanceY * 0.3);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const Icon = social.icon;

  return (
    <motion.a
      ref={buttonRef}
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="w-14 h-14 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
    >
      <Icon className="w-6 h-6" />
    </motion.a>
  );
};

export default ContactFooter;
