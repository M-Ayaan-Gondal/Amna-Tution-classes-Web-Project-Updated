import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Star, Quote, MessageCircle } from 'lucide-react';

interface TestimonialsSectionProps {
  onScrollToContact: () => void;
}

const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onScrollToContact }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const testimonials = [
    {
      name: 'Mrs. Fatima Ali',
      relation: 'Parent, Class 7',
      review: 'My son improved from 60% to 85% in just 6 months! Amna Teacher\'s personalized approach and regular feedback made all the difference. The small batch size ensures every child gets proper attention.',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?img=10',
      improvement: '60% → 85%',
    },
    {
      name: 'Hassan Ahmed',
      relation: 'Student, Class 5',
      review: 'Urdu and Islamiat became so easy for me after joining Amna Tuition Classes. The teacher explains everything clearly and makes learning fun with interactive methods.',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?img=8',
      improvement: 'A+ Grade',
    },
    {
      name: 'Fatima Khan',
      relation: 'Student, Class 8',
      review: 'Regular tests helped me stay consistent with my studies. I never miss my homework now and always feel prepared for exams. Thank you Amna Teacher for making me confident!',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?img=5',
      improvement: 'Top of Class',
    },
    {
      name: 'Mr. Mohammad Khan',
      relation: 'Parent, Class 3',
      review: 'Great attention to basics for younger kids. My daughter loves going to classes and her foundation in all subjects has become very strong. Highly recommended for primary students.',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?img=12',
      improvement: 'Strong Foundation',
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
        duration: 0.7,
      },
    },
  };

  return (
    <section id="testimonials" className="py-20 bg-secondary/30" ref={ref}>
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
            Testimonials
          </motion.span>
          <h2 className="font-clash font-bold text-3xl md:text-4xl lg:text-5xl mb-6 text-foreground">
            What Parents &
            <span className="block text-primary">Students Say</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our students and their parents 
            have to say about their learning journey with us.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Card className="h-full bg-gradient-card border-border/50 hover:shadow-large transition-all duration-300 hover:-translate-y-2 group">
                <CardContent className="p-6">
                  {/* Quote Icon */}
                  <div className="flex justify-between items-start mb-4">
                    <Quote className="w-8 h-8 text-primary/30 flex-shrink-0" />
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        testimonial.improvement.includes('%') 
                          ? 'bg-success/10 text-success' 
                          : 'bg-primary/10 text-primary'
                      }`}>
                        {testimonial.improvement}
                      </span>
                    </div>
                  </div>

                  {/* Review Text */}
                  <p className="text-muted-foreground leading-relaxed mb-6 text-base">
                    "{testimonial.review}"
                  </p>

                  {/* Rating */}
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center space-x-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20"
                      loading="lazy"
                    />
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.relation}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Section */}
        <motion.div
          className="bg-gradient-primary rounded-3xl p-8 md:p-12 text-center text-white mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="max-w-3xl mx-auto">
            <h3 className="font-clash font-bold text-3xl mb-6">
              Trusted by 50+ Families
            </h3>
            <p className="text-lg opacity-90 mb-8 leading-relaxed">
              Join a community of successful students and satisfied parents. Our commitment to 
              excellence has made us the preferred choice for quality education in the area.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <div className="text-4xl mb-2">👨‍👩‍👧‍👦</div>
                <div className="text-2xl font-clash font-bold mb-1">50+</div>
                <div className="opacity-90">Happy Families</div>
              </motion.div>
              
              <motion.div
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.0 }}
              >
                <div className="text-4xl mb-2">⭐</div>
                <div className="text-2xl font-clash font-bold mb-1">4.5</div>
                <div className="opacity-90">Average Rating</div>
              </motion.div>
              
              <motion.div
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.2 }}
              >
                <div className="text-4xl mb-2">🏆</div>
                <div className="text-2xl font-clash font-bold mb-1">90%+</div>
                <div className="opacity-90">A Grade Results</div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <div className="bg-card rounded-2xl p-8 shadow-soft border border-border/50">
            <h3 className="font-clash font-bold text-2xl mb-4 text-foreground">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Your child's academic success story starts here. Book a free demo class today 
              and experience the difference personalized learning makes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                onClick={onScrollToContact}
                className="bg-gradient-primary hover:shadow-glow transition-all duration-300 min-w-[200px]"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Get Your Best Admission
              </Button>
              <div className="text-sm text-muted-foreground">
                📞 <span className="font-semibold">03228901832</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;