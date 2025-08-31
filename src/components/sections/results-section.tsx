import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Award, TrendingUp, Users, MessageCircle } from 'lucide-react';

interface ResultsSectionProps {
  onScrollToContact: () => void;
}

const ResultsSection: React.FC<ResultsSectionProps> = ({ onScrollToContact }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const results = [
    {
      title: 'Outstanding Academic Improvement',
      description: 'Students show remarkable improvement in their grades within the first 3 months of joining our classes.',
      metric: '90%+',
      metricLabel: 'A Grade Students',
      icon: Award,
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
    {
      title: 'Consistent Progress Tracking',
      description: 'Regular assessments and feedback ensure every student stays on track with their learning goals.',
      metric: '100%',
      metricLabel: 'Parent Satisfaction',
      icon: TrendingUp,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Small Batch Success',
      description: 'Our small batch approach allows for personalized attention leading to better learning outcomes.',
      metric: '5-8',
      metricLabel: 'Students per Batch',
      icon: Users,
      color: 'text-accent-foreground',
      bgColor: 'bg-accent/10',
    },
  ];

  const testimonialResults = [
    {
      text: 'My daughter improved from 65% to 92% in just 6 months! The personalized attention made all the difference.',
      student: 'Ayesha - Class 7',
      improvement: '+27%',
    },
    {
      text: 'Hassan was struggling with Urdu, but now he scores A+ consistently. Thank you Amna Teacher!',
      student: 'Hassan - Class 5',
      improvement: 'A+ Grade',
    },
    {
      text: 'The concept-based learning approach helped my son understand mathematics better than ever before.',
      student: 'Ali - Class 6',
      improvement: 'A Grade',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="results" className="py-20 bg-background overflow-x-hidden" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="inline-block px-4 py-2 bg-success/10 text-success rounded-full text-sm font-medium mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Our Results
          </motion.span>
          <h2 className="font-clash font-bold text-3xl md:text-4xl lg:text-5xl mb-6 text-foreground">
            Proven
            <span className="block text-primary">Success Stories</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our students' success is our biggest achievement. Here's what we've accomplished together 
            through dedicated learning and personalized attention.
          </p>
        </motion.div>

        {/* Results Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {results.map((result, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Card className="h-full bg-gradient-card border-border/50 hover:shadow-medium transition-all duration-300 hover:-translate-y-1 group text-center">
                <CardContent className="p-6">
                  <motion.div
                    className={`w-16 h-16 ${result.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 5 }}
                  >
                    <result.icon className={`w-8 h-8 ${result.color}`} />
                  </motion.div>
                  
                  <div className="mb-4">
                    <div className={`text-4xl font-clash font-bold ${result.color} mb-1`}>
                      {result.metric}
                    </div>
                    <div className="text-sm text-muted-foreground font-medium">
                      {result.metricLabel}
                    </div>
                  </div>

                  <h3 className="font-clash font-semibold text-xl mb-3 text-foreground">
                    {result.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {result.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Success Stories */}
        <motion.div
          className="bg-gradient-primary rounded-3xl p-8 md:p-12 text-white mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="text-center mb-10">
            <h3 className="font-clash font-bold text-3xl mb-4">
              Recent Success Stories
            </h3>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Real results from real students. These improvements speak to our commitment 
              to excellence in education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialResults.map((story, index) => (
              <motion.div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="mb-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${
                    story.improvement.includes('+') ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'
                  }`}>
                    {story.improvement}
                  </span>
                </div>
                <p className="text-white/90 mb-4 leading-relaxed">
                  "{story.text}"
                </p>
                <div className="text-white/70 font-medium">
                  — {story.student}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Key Achievements */}
        <motion.div
          className="text-center bg-card rounded-2xl p-8 shadow-soft border border-border/50 mb-12"
          initial={{ opacity: 0,y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
            <h3 className="font-clash font-bold text-2xl mb-6 text-foreground">
              Key Achievements in 3+ Years
            </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: '50+', label: 'Students Taught' },
              { number: '90%+', label: 'A Grade Results' },
              { number: '3+', label: 'Years Experience' },
              { number: '100%', label: 'Parent Satisfaction' },
            ].map((achievement, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-clash font-bold text-primary mb-2">
                  {achievement.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {achievement.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <p className="text-lg text-muted-foreground mb-6">
            Join our success stories. Start your child's journey to academic excellence today.
          </p>
          <Button
            size="lg"
            onClick={onScrollToContact}
            className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Get Your Best Admission
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ResultsSection;