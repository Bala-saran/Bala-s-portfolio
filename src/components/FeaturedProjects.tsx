import { motion } from 'framer-motion';
import { memo, useState } from 'react';
import { ExternalLink, Github, X, ShieldAlert } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
}

const projects: Project[] = [
  {
    title: 'Sivaji AI',
    description: 'An innovative AI-powered PWA website developed as a Progressive Web App and converted into a mobile app for seamless cross-platform experience.',
    image: 'https://images.unsplash.com/photo-1677386435847-d4dca39d0e4b?w=800&auto=format&fit=crop',
    tags: ['React', 'AI/ML', 'PWA', 'Mobile'],
    liveUrl: 'https://brainstormcreations.mgrai.mywp.info/',
    githubUrl: 'https://github.com/Bala-saran/daily-reset-chat',
  },
  {
    title: 'MediStock Finder',
    description: 'A comprehensive medical inventory management system with admin dashboard and separate websites for different departments and stock tracking.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&auto=format&fit=crop',
    tags: ['MERN Stack', 'Admin Dashboard', 'MongoDB'],
    liveUrl: 'https://medistockfinder.netlify.app/',
    githubUrl: 'https://github.com/Bala-saran/medistock-finder',
  },
  {
    title: 'Nutritham Private Limited',
    description: 'Professional company website developed for Nutritham Private Limited featuring product showcase, services, and client engagement features.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop',
    tags: ['React', 'Tailwind CSS', 'Responsive'],
    liveUrl: 'https://nutrithamprivatelimited.netlify.app',
    githubUrl: '#sensitive',
  },
  {
    title: 'WheelResQ',
    description: 'A location-based service application to find nearby puncture shops and emergency tire repair services with real-time location tracking.',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop',
    tags: ['React', 'Maps API', 'Real-time Location'],
    liveUrl: 'https://wheelresq.netlify.app/auth',
    githubUrl: 'https://github.com/Bala-saran/WheelResQ-Main',
  },
  {
    title: 'Audio Denoiser',
    description: 'An AI-powered audio processing tool that removes background noise and enhances audio quality using advanced machine learning algorithms.',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop',
    tags: ['Python', 'AI/ML', 'Streamlit', 'Audio Processing'],
    liveUrl: '#',
    githubUrl: 'https://github.com/Bala-saran/Denoise-Backend-Model',
  },
];

const ProjectCard = memo(({ project, index }: { project: Project; index: number }) => {
  const [showPopup, setShowPopup] = useState(false);
  const [popupType, setPopupType] = useState<'not-deployed' | 'sensitive'>('not-deployed');

  const handleLiveClick = (e: React.MouseEvent) => {
    if (project.liveUrl === '#') {
      e.preventDefault();
      setPopupType('not-deployed');
      setShowPopup(true);
    }
  };

  const handleGithubClick = (e: React.MouseEvent) => {
    if (project.githubUrl === '#sensitive') {
      e.preventDefault();
      setPopupType('sensitive');
      setShowPopup(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative"
    >
      <div className="relative rounded-3xl overflow-hidden bg-card border border-border/50 hover:border-primary/30 transition-colors">
        {/* Image Container */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLiveClick}
              className="p-3 rounded-full bg-foreground text-background hover:bg-primary hover:text-primary-foreground transition-colors translate-y-4 group-hover:translate-y-0 transition-transform duration-200"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleGithubClick}
              className="p-3 rounded-full bg-foreground text-background hover:bg-primary hover:text-primary-foreground transition-colors translate-y-4 group-hover:translate-y-0 transition-transform duration-200 delay-75"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-display text-xl font-bold mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
          onClick={() => setShowPopup(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative max-w-md w-full mx-4 p-6 rounded-2xl bg-card border border-border shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-3 right-3 p-1 rounded-full hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>
            {popupType === 'sensitive' ? (
              <>
                <div className="flex items-center gap-2 mb-3">
                  <ShieldAlert className="w-6 h-6 text-yellow-500" />
                  <h3 className="font-display text-xl font-bold text-foreground">Sensitive Data</h3>
                </div>
                <p className="text-muted-foreground mb-5">
                  This repository contains sensitive data and cannot be viewed publicly. The source code is private to protect confidential information.
                </p>
                <button
                  onClick={() => setShowPopup(false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-primary-foreground glow-button overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-neon-gradient" />
                  <span className="relative z-10">Understood</span>
                </button>
              </>
            ) : (
              <>
                <h3 className="font-display text-xl font-bold mb-3 text-foreground">Not Deployed Yet</h3>
                <p className="text-muted-foreground mb-5">
                  This project is not currently deployed due to Render upgrade requirements. You can visit the source code on GitHub instead.
                </p>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-primary-foreground glow-button overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-neon-gradient" />
                  <span className="relative z-10 flex items-center gap-2">
                    <Github className="w-4 h-4" />
                    View on GitHub
                  </span>
                </a>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
});

ProjectCard.displayName = 'ProjectCard';

const FeaturedProjects = memo(() => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-secondary text-muted-foreground mb-4">
            Portfolio
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Handpicked projects showcasing my best work
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
});

FeaturedProjects.displayName = 'FeaturedProjects';

export default FeaturedProjects;