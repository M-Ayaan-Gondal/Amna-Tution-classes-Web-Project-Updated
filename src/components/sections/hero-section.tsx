import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Button } from '../ui/button';
import { Phone, MessageCircle, Star, Users, Award, Clock } from 'lucide-react';
import heroImage from '../../assets/hero-education.jpg';

interface HeroSectionProps {
  onScrollToContact: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onScrollToContact }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const whatsappClick = () => {
    window.open('https://wa.me/9231029892053?text=Hello%20Amna%20Tution%20Classes%2C%20I%20want%20to%20book%20a%20free%20demo%20class.', '_blank');
  };

  const callClick = () => {
    window.open('tel:+9231029892053', '_self');
  };

  const badges = [
    { icon: Clock, text: '2+ Years Experience', color: 'bg-primary/10 text-primary' },
    { icon: Users, text: 'Small Batches', color: 'bg-accent/10 text-accent-foreground' },
    { icon: Award, text: '90%+ A Grade', color: 'bg-success/10 text-success' },
  ];

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero"
      ref={ref}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0 repeat"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
      </div>

      {/* Background Image */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src={heroImage} 
          alt="Students learning"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero/80"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="font-clash font-bold text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
              Transform Your Child's
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-accent animate-fade-in-up">
                Academic Journey
              </span>
            </h1>
          </motion.div>

          {/* Tagline */}
          <motion.p
            className="text-xl md:text-2xl mb-4 text-white/90 font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Amna Tution for Class Nursery to 8th
          </motion.p>

          {/* Short Description */}
          <motion.p
            className="text-lg mb-8 text-white/80 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Personalized learning for every student, with proven results. 
            Experience concept-based learning with regular assessments.
          </motion.p>

          {/* Achievement Badges */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {badges.map((badge, index) => (
              <motion.div
                key={index}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full backdrop-blur-sm border border-white/20 ${badge.color}`}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
              >
                <badge.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{badge.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <Button
              size="lg"
              onClick={onScrollToContact}
              className="bg-white text-primary hover:bg-white/90 shadow-large hover:shadow-glow transition-all duration-300 min-w-[200px]"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp Now
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={callClick}
              className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm min-w-[200px]"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Now
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="mt-12 flex flex-wrap justify-center items-center gap-6 text-white/60"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="ml-2 text-sm">Trusted by 100+ families</span>
            </div>
            <div className="h-4 w-px bg-white/20 hidden sm:block"></div>
            <div className="text-sm">
              <span className="font-semibold">📞 031029892053</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;