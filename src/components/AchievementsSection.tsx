import { motion } from 'framer-motion';
import { memo } from 'react';
import { Trophy, Award, Star, Zap, Medal, Target } from 'lucide-react';

const achievements = [
  {
    title: 'Python Fundamentals to Libraries',
    description: 'Mastered Python fundamentals including variables, data types, functions, OOP, and explored various libraries like NumPy, Pandas, and Matplotlib.',
    date: '2024',
    icon: Trophy,
    color: 'from-yellow-400 to-orange-500',
  },
  {
    title: 'Full Stack Development',
    description: 'Completed a 3-month intensive course covering React, Node.js, and MongoDB fundamentals.',
    date: '2025',
    icon: Award,
    color: 'from-primary to-accent',
  },
  {
    title: 'Machine Learning Basics',
    description: 'Certified in Machine Learning fundamentals including supervised & unsupervised learning techniques.',
    date: '2024',
    icon: Star,
    color: 'from-orange-400 to-red-500',
  },
  {
    title: 'Cyber Security',
    description: 'Course offered by Tech Mahindra Foundation through Skill India Digital Hub program.',
    date: '2023',
    icon: Zap,
    color: 'from-green-400 to-emerald-500',
  },
  {
    title: 'Viksit Bharat @2047',
    description: 'Awarded for contributing innovative ideas towards realizing the vision of VIKSIT BHARAT BY 2047.',
    date: '2023',
    icon: Medal,
    color: 'from-purple-400 to-pink-500',
  },
  {
    title: 'AI/ML Internship',
    description: 'Recently completed internship at Apex Seekers EdTech, working on AI-powered solutions and ML projects.',
    date: '2025',
    icon: Target,
    color: 'from-blue-400 to-cyan-500',
  },
];

const AchievementNode = memo(({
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={`relative flex items-center gap-8 ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Timeline node */}
      <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 z-10">
        <div
          className={`w-4 h-4 rounded-full bg-gradient-to-br ${achievement.color} shadow-lg`}
        />
      </div>

      {/* Content card */}
      <div className={`ml-20 md:ml-0 md:w-5/12 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
        <div className="glass-card p-6 group cursor-default hover:scale-[1.02] transition-transform">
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
              <h3 className="font-display text-lg font-bold group-hover:text-primary transition-colors">
                {achievement.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {achievement.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="hidden md:block md:w-5/12" />
    </motion.div>
  );
});

AchievementNode.displayName = 'AchievementNode';

const AchievementsSection = memo(() => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-secondary text-muted-foreground mb-4">
            Milestones
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Achievements & <span className="gradient-text">Milestones</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Key moments and accomplishments in my journey
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/30 md:-translate-x-px" />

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
});

AchievementsSection.displayName = 'AchievementsSection';

export default AchievementsSection;