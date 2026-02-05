import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'Fintech Dashboard',
    description: 'A comprehensive financial analytics platform with real-time data visualization and AI-powered insights.',
    tags: ['React', 'TypeScript', 'D3.js', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'E-Commerce Platform',
    description: 'Modern e-commerce solution with seamless checkout, inventory management, and customer analytics.',
    tags: ['Next.js', 'Stripe', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'AI Content Studio',
    description: 'Generative AI platform for creating marketing content, images, and copy at scale.',
    tags: ['Python', 'OpenAI', 'React', 'FastAPI'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Healthcare Portal',
    description: 'Patient management system with telemedicine capabilities and HIPAA-compliant data handling.',
    tags: ['React', 'AWS', 'GraphQL'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Real Estate App',
    description: 'Property listing platform with virtual tours, AI valuation, and mortgage calculator.',
    tags: ['React Native', 'Three.js', 'Firebase'],
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Social Platform',
    description: 'Community-driven social network with real-time messaging, content sharing, and event management.',
    tags: ['Next.js', 'Socket.io', 'Redis'],
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop',
    link: '#',
  },
];

const SelectedWorks = () => {
  return (
    <section id="work" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Selected <span className="gradient-text">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A showcase of projects where I've pushed creative and technical boundaries
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              {...project}
              index={index}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
          >
            <span>View All Projects</span>
            <svg 
              className="w-4 h-4 group-hover:translate-x-1 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default SelectedWorks;
