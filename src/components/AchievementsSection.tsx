import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Trophy, Award, Star, Zap, Medal, Target } from 'lucide-react';

const achievements = [
  {
    title: 'Hackathon Winner',
    description: 'First place at TechCrunch Disrupt Hackathon 2024',
    date: '2024',
    icon: Trophy,
    color: 'from-yellow-400 to-orange-500',
  },
  {
    title: 'Open Source Contributor',
    description: 'Top 1% contributor to React ecosystem',
    date: '2023',
    icon: Star,
    color: 'from-primary to-accent',
  },
  {
    title: 'AWS Certified',
    description: 'Solutions Architect Professional certification',
    date: '2023',
    icon: Award,
    color: 'from-orange-400 to-red-500',
  },
  {
    title: 'Product Launch',
    description: 'Launched SaaS product with 10K+ users in first month',
    date: '2022',
    icon: Zap,
    color: 'from-green-400 to-emerald-500',
  },
  {
    title: 'Design Award',
    description: 'Awwwards Site of the Day for portfolio redesign',
    date: '2022',
    icon: Medal,
    color: 'from-purple-400 to-pink-500',
  },
  {
    title: 'Startup Advisor',
    description: 'Technical advisor for 3 Y Combinator startups',
    date: '2021',
    icon: Target,
    color: 'from-blue-400 to-cyan-500',
  },
];

const AchievementsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ['0%', '100%']);

  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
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
            Milestones
          </motion.span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Achievements & <span className="gradient-text">Milestones</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Key moments and accomplishments in my journey
          </p>
        </motion.div>

        <div ref={containerRef} className="relative max-w-3xl mx-auto">
          {/* Timeline line background */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-px" />
          
          {/* Animated timeline line */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-8 md:left-1/2 top-0 w-0.5 bg-neon-gradient md:-translate-x-px origin-top"
          />

          {/* Achievement nodes */}
          <div className="relative space-y-12">
            {achievements.map((achievement, index) => (
              <AchievementNode
                key={achievement.title}
                achievement={achievement}
                index={index}
                isLeft={index % 2 === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const AchievementNode = ({
  achievement,
  index,
  isLeft,
}: {
  achievement: typeof achievements[0];
  index: number;
  isLeft: boolean;
}) => {
  const Icon = achievement.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative flex items-center gap-8 ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Timeline node */}
      <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 z-10">
        <motion.div
          whileHover={{ scale: 1.2 }}
          className={`w-4 h-4 rounded-full bg-gradient-to-br ${achievement.color} shadow-lg`}
          style={{
            boxShadow: `0 0 20px hsl(var(--primary) / 0.5)`,
          }}
        />
      </div>

      {/* Content card */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className={`ml-20 md:ml-0 md:w-5/12 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}
      >
        <div className="glass-card p-6 group cursor-default">
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${achievement.color} flex items-center justify-center flex-shrink-0`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                  {achievement.date}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold group-hover:gradient-text transition-all duration-300">
                {achievement.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {achievement.description}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Spacer for opposite side */}
      <div className="hidden md:block md:w-5/12" />
    </motion.div>
  );
};

export default AchievementsSection;
