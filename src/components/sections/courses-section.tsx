import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Button } from '../ui/button';
import { BookOpen, Users, Clock, MessageCircle } from 'lucide-react';

interface CoursesSectionProps {
  onScrollToContact: () => void;
}

const CoursesSection: React.FC<CoursesSectionProps> = ({ onScrollToContact }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const courses = [
    {
      title: 'Classes 5 to 8',
      subjects: ['Urdu', 'Islamiat', 'English'],
      description: 'Specialized subject-focused learning for middle school students with emphasis on language skills and Islamic studies.',
      features: ['Individual attention', 'Subject expertise', 'Regular assessments'],
      icon: '📚',
      color: 'border-primary/20 hover:border-primary/50',
      bgGradient: 'bg-gradient-to-br from-primary/5 to-primary-light/10',
    },
    {
      title: 'Classes Nursery to 4',
      subjects: ['All Subjects'],
      description: 'Comprehensive foundation building for young learners covering all essential subjects with fun and interactive methods.',
      features: ['Fun learning methods', 'Foundation building', 'All subjects covered'],
      icon: '🎯',
      color: 'border-accent/20 hover:border-accent/50',
      bgGradient: 'bg-gradient-to-br from-accent/5 to-accent/10',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
      },
    },
  };

  return (
    <section id="courses" className="py-20 bg-secondary/30 overflow-x-hidden" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Our Courses
          </motion.span>
          <h2 className="font-clash font-bold text-3xl md:text-4xl lg:text-5xl mb-6 text-foreground">
            Courses We
            <span className="block text-primary">Offer</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From foundational learning for young minds to specialized subject teaching 
            for middle school students, we cover it all.
          </p>
        </motion.div>

        {/* Courses Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {courses.map((course, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Card className={`h-full ${course.bgGradient} border-2 ${course.color} hover:shadow-large transition-all duration-300 hover:-translate-y-2 group`}>
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="text-4xl">{course.icon}</div>
                    <div>
                      <h3 className="font-clash font-bold text-2xl text-foreground group-hover:text-primary transition-colors duration-300">
                        {course.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {course.subjects.map((subject, subIndex) => (
                          <span
                            key={subIndex}
                            className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium"
                          >
                            {subject}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {course.description}
                  </p>
                </CardHeader>
                
                <CardContent className="pt-0">
                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3 flex items-center">
                      <BookOpen className="w-4 h-4 mr-2 text-primary" />
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {course.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-muted-foreground">
                          <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Course Info */}
                  <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-card/50 rounded-lg border border-border/50">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4 text-primary" />
                      <span>Small Batches</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>Flexible Timings</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <Button
                    onClick={onScrollToContact}
                    className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
                    size="lg"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Enroll Now
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          className="text-center bg-card rounded-2xl p-8 shadow-soft border border-border/50"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="font-clash font-bold text-2xl mb-4 text-foreground">
            Teaching Methodology
          </h3>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto mb-6">
            Our concept-based learning approach ensures students understand the 'why' behind every topic. 
            We conduct regular tests to track progress and provide personalized feedback to help each 
            student reach their full potential.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center space-x-2 px-4 py-2 bg-primary/10 text-primary rounded-full">
              <span className="text-sm font-medium">📝 Regular Tests</span>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 bg-success/10 text-success rounded-full">
              <span className="text-sm font-medium">💡 Concept Clarity</span>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 bg-accent/10 text-accent-foreground rounded-full">
              <span className="text-sm font-medium">📞 Parent Updates</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CoursesSection;