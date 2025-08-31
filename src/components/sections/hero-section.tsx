import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "../ui/button";
import { Phone, MessageCircle, Star, Users, Award, Clock } from "lucide-react";

interface HeroSectionProps {
  onScrollToContact: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onScrollToContact }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const whatsappClick = () => {
    window.open(
      "https://wa.me/923228901832?text=Hello%20Amna%20Tution%20Classes%2C%20I%20want%20to%20get%20my%20best%20admission.",
      "_blank"
    );
  };

  const callClick = () => {
    window.open("tel:+923228901832", "_self");
  };

  const badges = [
    {
      icon: Clock,
      text: "3+ Years Experience",
      color: "bg-primary/10 text-white",
    },
    {
      icon: Users,
      text: "Small Batches",
      color: "bg-accent/10 text-blue-200",
    },
    {
      icon: Award,
      text: "90%+ A Grade",
      color: "bg-green-500/10 text-green-300",
    },
  ];

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero px-4 sm:px-6 lg:px-8"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0 repeat"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto text-center text-white">
        {/* Main Headline */}
        <motion.h1
          className="font-clash font-bold 
             text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
             leading-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Transform Your Child's
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-accent">
            Academic Journey
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="text-lg sm:text-xl md:text-2xl mb-4 text-white/90 font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Amna Tution for Class Nursery to 8th
        </motion.p>

        {/* Short Description */}
        <motion.p
          className="text-base sm:text-lg md:text-xl mb-8 text-white/80 max-w-2xl mx-auto px-2"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Personalized learning for every student, with proven results.
          Experience concept-based learning with regular assessments.
        </motion.p>

        {/* Achievement Badges */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-full backdrop-blur-sm border border-white/20 ${badge.color}`}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
            >
              <badge.icon className="w-4 h-4" />
              <span className="text-xs sm:text-sm md:text-base font-medium">
                {badge.text}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center px-2"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <Button
            size="lg"
            onClick={onScrollToContact} // ✅ contact section pe scroll karega
            className="w-full sm:w-auto bg-green-500 text-white hover:bg-green-600 shadow-lg transition-all duration-300 min-w-[200px]"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            WhatsApp Now
          </Button>
          <Button
            size="lg"
            onClick={onScrollToContact} // ✅ contact section pe scroll karega
            className="w-full sm:w-auto border border-purple-500 text-purple-600 bg-white hover:bg-purple-50 transition-all duration-300 min-w-[200px]"
          >
            <Phone className="w-5 h-5 mr-2" />
            Call Now
          </Button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 text-white/70 text-sm"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          <div className="flex items-center space-x-1">
            {[...Array(4)].map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 fill-yellow-400 text-yellow-400"
              />
            ))}
            <Star className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />
            <span className="ml-2">4.5★ Trusted by 50+ families</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
