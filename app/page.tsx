'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Mail, ArrowRight, Download, ExternalLink, Phone } from 'lucide-react'
import Header from '@/components/Header'
import { portfolioData } from '@/lib/portfolio-data'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

const portraitVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.73.083-.73 1.205.085 1.838 1.238 1.838 1.238 1.07 1.835 2.807 1.305 3.492.998.108-.775.418-1.305.761-1.605-2.665-.303-5.467-1.333-5.467-5.93 0-1.31.468-2.382 1.235-3.222-.123-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23A11.5 11.5 0 0112 5.803c1.02.004 2.047.137 3.006.402 2.29-1.552 3.297-1.23 3.297-1.23.655 1.653.242 2.873.119 3.176.77.84 1.234 1.912 1.234 3.222 0 4.61-2.807 5.625-5.48 5.92.43.37.814 1.103.814 2.223 0 1.606-.015 2.897-.015 3.29 0 .321.216.694.825.576C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true" fill="currentColor">
    <path d="M6.94 8.2a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2ZM5.4 9.4h2.8V18H5.4V9.4Zm3.9 0h2.7v1.1h.04c.4-.7 1.3-1.5 2.7-1.5 2.9 0 3.4 1.9 3.4 4.4V18h-2.8v-7.4c0-1.8-.03-4.1-2.5-4.1-2.5 0-2.9 1.9-2.9 3.9V18H9.3V9.4Z" />
  </svg>
)

const LeetCodeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true" fill="currentColor">
    <path d="M13.8 2.1a1.5 1.5 0 0 0-2.1 0L2.1 11.7a1.5 1.5 0 0 0 0 2.1l9.6 9.6a1.5 1.5 0 0 0 2.1 0l9.6-9.6a1.5 1.5 0 0 0 0-2.1L13.8 2.1ZM9.3 12l2.7-2.7 2.7 2.7-2.7 2.7L9.3 12Zm5.3 0 2.7-2.7 2.7 2.7-2.7 2.7-2.7-2.7Z" />
  </svg>
)

export default function Home() {
  useEffect(() => {
    const theme = localStorage.theme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[100svh] sm:min-h-screen bg-gradient-to-b from-black via-black/80 to-background dark:from-slate-950 dark:via-slate-900 dark:to-background overflow-hidden pt-20 sm:pt-0 transition-[background-color,background-image,opacity,transform] duration-700 ease-out">
        {/* Portrait Background */}
        <motion.div
          className="absolute inset-0 w-full h-full pointer-events-none"
          initial="hidden"
          animate="visible"
          variants={portraitVariants}
        >
          {/* Desktop & Tablet: Portrait on right side */}
          <div className="hidden md:block absolute right-0 top-0 w-1/2 h-full">
            <Image
              src="/portrait.jpeg"
              alt="Balasaran V"
              fill
              className="object-cover object-right"
              priority
              quality={95}
            />
            {/* Gradient fade overlay from left to right */}
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black opacity-25 transition-opacity duration-700 ease-out" />
          </div>

          {/* Mobile: Portrait as a visible background */}
          <div className="md:hidden absolute inset-0">
            <Image
              src="/portrait.jpeg"
              alt="Balasaran V"
              fill
              sizes="100vw"
              className="object-cover object-center opacity-70 brightness-105 contrast-105"
              priority
              quality={90}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/75 to-black/90 transition-opacity duration-700 ease-out" />
          </div>
        </motion.div>

        {/* Content Container */}
        <div className="relative z-10 flex flex-col justify-start min-h-[100svh] pt-28 pb-10 sm:pt-0 sm:pb-0 sm:justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="container-portfolio"
          >
            <div className="max-w-2xl">
              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                {portfolioData.name}
              </motion.h1>

              <motion.div
                className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 sm:mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                {portfolioData.titles.map((title, i) => (
                  <span key={i} className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/10 text-white text-[11px] sm:text-sm font-medium backdrop-blur-sm border border-white/20">
                    {title}
                  </span>
                ))}
              </motion.div>

              <motion.p
                className="text-base sm:text-lg text-gray-300 mb-6 sm:mb-8 max-w-[17rem] sm:max-w-xl leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                {portfolioData.description}
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-4 mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <a
                  href="#contact"
                  className="px-8 py-3 bg-blue-500 text-white rounded-lg font-semibold tracking-[0.2em] uppercase text-[0.72rem] sm:text-[0.8rem] hover:bg-blue-600 transition-all duration-300 flex items-center gap-2 shadow-lg shadow-blue-500/20"
                >
                  Get in Touch <ArrowRight size={18} />
                </a>
                <a
                  href="/Balasaran_Resume final.pdf"
                  download="Balasaran's Resume!"
                  className="px-8 py-3 border border-white/30 text-white rounded-lg font-semibold tracking-[0.2em] uppercase text-[0.72rem] sm:text-[0.8rem] hover:bg-white/10 transition-all duration-300 flex items-center gap-2 backdrop-blur-sm"
                >
                  <Download size={18} /> Resume
                </a>
              </motion.div>

              <motion.div
                className="flex flex-wrap gap-2 sm:gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                <a href={portfolioData.github} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-blue-500 px-3 py-2 text-[0.72rem] sm:text-sm font-semibold tracking-[0.2em] uppercase text-white transition-all duration-300 hover:bg-blue-600 shadow-md shadow-blue-500/20">
                  GitHub
                </a>
                <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-blue-500 px-3 py-2 text-[0.72rem] sm:text-sm font-semibold tracking-[0.2em] uppercase text-white transition-all duration-300 hover:bg-blue-600 shadow-md shadow-blue-500/20">
                  LinkedIn
                </a>
                <a href={portfolioData.leetcode} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-blue-500 px-3 py-2 text-[0.72rem] sm:text-sm font-semibold tracking-[0.2em] uppercase text-white transition-all duration-300 hover:bg-blue-600 shadow-md shadow-blue-500/20">
                  LeetCode
                </a>
                <a href={`mailto:${portfolioData.email}`} className="rounded-lg bg-blue-500 px-3 py-2 text-[0.72rem] sm:text-sm font-semibold tracking-[0.2em] uppercase text-white transition-all duration-300 hover:bg-blue-600 shadow-md shadow-blue-500/20">
                  Email
                </a>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding scroll-mt-24 sm:scroll-mt-28 border-t border-border">
        <motion.div
          className="container-portfolio"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          <h2 className="text-4xl font-bold mb-12">About</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div variants={itemVariants}>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I&apos;m an AI &amp; ML developer focused on building practical, intelligent solutions using Java, Python, and modern software development practices.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Currently pursuing my degree at Hindusthan College of Technology (Salem), I&apos;m constantly learning and exploring emerging technologies in AI, ML, and software development.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-secondary rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-6">Quick Facts</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Experience</p>
                  <p className="font-semibold text-foreground">{portfolioData.experience}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Location</p>
                  <p className="font-semibold text-foreground">{portfolioData.location}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Interests</p>
                  <p className="font-semibold text-foreground">{portfolioData.interests.join(', ')}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-padding scroll-mt-24 sm:scroll-mt-28 border-t border-border">
        <motion.div
          className="container-portfolio"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          <h2 className="text-4xl font-bold mb-12">Skills & Expertise</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Languages', skills: portfolioData.skills.languages },
              { title: 'Frontend', skills: portfolioData.skills.frontend },
              { title: 'Backend', skills: portfolioData.skills.backend },
              { title: 'Database', skills: portfolioData.skills.database },
              { title: 'Tools & DevOps', skills: portfolioData.skills.tools },
            ].map((category, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-secondary rounded-xl p-6"
              >
                <h3 className="font-semibold text-lg mb-4 text-foreground">{category.title}</h3>
                <div className="space-y-3">
                  {category.skills.map((skill, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{skill.name}</span>
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">{skill.level}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Experience Section */}
      <section className="section-padding border-t border-border">
        <motion.div
          className="container-portfolio"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          <h2 className="text-4xl font-bold mb-12">Experience & Learning</h2>
          
          <div className="space-y-6">
            {portfolioData.experience_items.map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="flex gap-6 pb-6 border-b border-border last:border-0"
              >
                <div className="text-2xl flex-shrink-0">{item.icon}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{item.organization}</p>
                  <p className="text-xs text-muted-foreground mb-3">{item.duration}</p>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-padding scroll-mt-24 sm:scroll-mt-28 border-t border-border">
        <motion.div
          className="container-portfolio"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          <h2 className="text-4xl font-bold mb-12">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {portfolioData.projects.map((project, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group bg-secondary rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center relative overflow-hidden">
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  )}
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-semibold mt-4 mb-2 text-foreground">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs bg-background text-foreground px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    {project.link !== '#' && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-primary hover:gap-3 transition-all"
                      >
                        View <ExternalLink size={14} />
                      </a>
                    )}
                    {project.github !== '#' && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-primary hover:gap-3 transition-all"
                      >
                        GitHub <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="section-padding scroll-mt-24 sm:scroll-mt-28 border-t border-border">
        <motion.div
          className="container-portfolio"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          <h2 className="text-4xl font-bold mb-12">Achievements & Certifications</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioData.achievements.map((achievement, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-secondary rounded-xl p-6 text-center"
              >
                <div className="text-4xl mb-4">{achievement.icon}</div>
                <h3 className="font-semibold text-foreground mb-2">{achievement.title}</h3>
                <p className="text-xs text-muted-foreground mb-3">{achievement.issuer}</p>
                <p className="text-sm text-muted-foreground">{achievement.date}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding scroll-mt-24 sm:scroll-mt-28 border-t border-border">
        <motion.div
          className="container-portfolio max-w-2xl mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={containerVariants}
        >
          <h2 className="text-4xl font-bold mb-6">Let&apos;s Work Together</h2>
          <p className="text-lg text-muted-foreground mb-12">
            I&apos;m always open to new opportunities and collaborations. Feel free to reach out!
          </p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <a
              href={`mailto:${portfolioData.email}`}
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <Mail size={18} /> Send an Email
            </a>
            <a
              href={`tel:${portfolioData.phone}`}
              className="px-8 py-4 border border-border rounded-lg font-medium hover:bg-secondary transition-colors flex items-center justify-center gap-2"
            >
              <Phone size={18} /> {portfolioData.phone}
            </a>
            <a
              href={portfolioData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-border rounded-lg font-medium hover:bg-secondary transition-colors"
            >
              Connect on LinkedIn
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4 text-sm"
          >
            <a href={portfolioData.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors font-normal">
              GitHub
            </a>
            <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors font-normal">
              LinkedIn
            </a>
            <a href={portfolioData.leetcode} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors font-normal">
              LeetCode
            </a>
            <a href={`mailto:${portfolioData.email}`} className="text-muted-foreground hover:text-foreground transition-colors font-normal">
              Email
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-secondary/50">
        <motion.div
          className="container-portfolio text-center text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <p>© 2026 Balasaran V. All rights reserved.</p>
          <p className="text-sm mt-2">Crafted with precision and passion</p>
        </motion.div>
      </footer>
    </div>
  )
}
