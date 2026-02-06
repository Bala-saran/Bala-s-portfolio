import { motion } from 'framer-motion';
import { useState } from 'react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all fields');
      return;
    }

    // Create WhatsApp message with form details
    const whatsappMessage = `Name: ${formData.name}%0AEmail: ${formData.email}%0AMessage: ${formData.message}`;
    
    // WhatsApp API URL - replace with your WhatsApp number
    const whatsappURL = `https://wa.me/916381775282?text=${whatsappMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappURL, '_blank');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      message: '',
    });
  };

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/Bala-saran', icon: 'GH' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/%CA%99%E1%B4%80%CA%9F%E1%B4%80%EA%9C%B1%E1%B4%80%CA%80%E1%B4%80%C9%B4-%E1%B4%A0-380523309', icon: 'LI' },
    { name: 'Instagram', url: 'https://www.instagram.com/itzz._.bala._.7', icon: 'IG' },
    { name: 'Twitter', url: 'https://x.com/BalaSaran07', icon: 'TW' },
  ];

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Have a project in mind? I'd love to hear about it. Let's discuss how we can work together.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="glass-card p-8 md:p-10"
          >
            <div className="space-y-6">
              {/* Name field */}
              <div className="relative">
                <motion.label
                  animate={{
                    y: focused === 'name' || formData.name ? -24 : 0,
                    scale: focused === 'name' || formData.name ? 0.85 : 1,
                    color: focused === 'name' ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
                  }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 top-3 origin-left pointer-events-none"
                >
                  Your Name
                </motion.label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent border-b-2 border-border focus:border-primary py-3 outline-none transition-colors text-foreground"
                />
              </div>

              {/* Email field */}
              <div className="relative">
                <motion.label
                  animate={{
                    y: focused === 'email' || formData.email ? -24 : 0,
                    scale: focused === 'email' || formData.email ? 0.85 : 1,
                    color: focused === 'email' ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
                  }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 top-3 origin-left pointer-events-none"
                >
                  Email Address
                </motion.label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent border-b-2 border-border focus:border-primary py-3 outline-none transition-colors text-foreground"
                />
              </div>

              {/* Message field */}
              <div className="relative">
                <motion.label
                  animate={{
                    y: focused === 'message' || formData.message ? -24 : 0,
                    scale: focused === 'message' || formData.message ? 0.85 : 1,
                    color: focused === 'message' ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
                  }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 top-3 origin-left pointer-events-none"
                >
                  Your Message
                </motion.label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused(null)}
                  rows={4}
                  className="w-full bg-transparent border-b-2 border-border focus:border-primary py-3 outline-none transition-colors text-foreground resize-none"
                />
              </div>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-8 w-full py-4 rounded-xl font-display font-medium text-primary-foreground glow-button overflow-hidden relative group"
            >
              <div className="absolute inset-0 bg-neon-gradient" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                Send Message
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </motion.button>
          </motion.form>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center gap-6 mt-12"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors font-display font-bold text-sm"
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
