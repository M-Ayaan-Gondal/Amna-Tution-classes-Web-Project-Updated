import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Phone, MessageCircle, Mail, MapPin, Heart } from 'lucide-react';

interface FooterSectionProps {
  onScrollToSection: (sectionId: string) => void;
}

const FooterSection: React.FC<FooterSectionProps> = ({ onScrollToSection }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const navigationLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'why-choose' },
    { label: 'Courses', id: 'courses' },
    { label: 'Results', id: 'results' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'Contact', id: 'contact' },
  ];

  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone',
      value: '031029892053',
      link: 'tel:+9231029892053',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: '031029892053',
      link: 'https://wa.me/9231029892053?text=Hello%20Amna%20Tution%20Classes',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'amna@gmail.com',
      link: 'mailto:amna@gmail.com',
    },
  ];

  const courses = [
    'Classes Nursery to 4 (All Subjects)',
    'Class 5-8 Urdu',
    'Class 5-8 English',
    'Class 5-8 Islamiat',
  ];

  return (
    <footer className="bg-gradient-hero text-white py-16" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                <span className="text-white font-clash font-bold text-xl">A</span>
              </div>
              <div>
                <h3 className="font-clash font-bold text-xl">
                  Amna Tution Classes
                </h3>
                <p className="text-white/80 text-sm">
                  Nursery to 8th Grade
                </p>
              </div>
            </div>
            <p className="text-white/80 leading-relaxed mb-6">
              Personalized learning for every student with 2+ years of experience. 
              Building strong foundations through concept-based teaching.
            </p>
            <div className="flex items-center space-x-2 text-white/60">
              <span className="text-success">✅</span>
              <span className="text-sm">90%+ Students Score A Grade</span>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h4 className="font-clash font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {navigationLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => onScrollToSection(link.id)}
                    className="text-white/80 hover:text-white transition-colors duration-200 text-left hover:translate-x-1 transform transition-transform"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Our Courses */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h4 className="font-clash font-bold text-lg mb-6">Our Courses</h4>
            <ul className="space-y-3">
              {courses.map((course, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-primary-light mt-1 flex-shrink-0">•</span>
                  <span className="text-white/80 text-sm">{course}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <h4 className="font-clash font-bold text-lg mb-6">Contact Info</h4>
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-4 h-4 text-white/80" />
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">{info.label}</p>
                    <a
                      href={info.link}
                      target={info.link.startsWith('http') ? '_blank' : '_self'}
                      rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-white hover:text-primary-light transition-colors duration-200 text-sm font-medium"
                    >
                      {info.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Contact Buttons */}
            <div className="mt-6 space-y-2">
              <a
                href="https://wa.me/9231029892053?text=Hello%20Amna%20Tution%20Classes%2C%20I%20want%20to%20book%20a%20free%20demo%20class."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 text-sm font-medium"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Now</span>
              </a>
              <a
                href="tel:+9231029892053"
                className="flex items-center justify-center space-x-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-colors duration-200 text-sm font-medium backdrop-blur-sm border border-white/20"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="pt-8 border-t border-white/20"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-white/60 text-sm text-center md:text-left">
              <p>© 2024 Amna Tution Classes. All rights reserved.</p>
            </div>
            <div className="flex items-center space-x-2 text-white/60 text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-400 fill-current" />
              <span>by dedicated teachers</span>
            </div>
          </div>
          
          {/* Additional Info */}
          <div className="mt-4 text-center">
            <p className="text-white/40 text-xs">
              Quality education • Small batches • Proven results • Personalized attention
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default FooterSection;