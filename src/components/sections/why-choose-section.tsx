import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Users, BookOpen, Trophy, Clock, MessageCircle } from "lucide-react";

interface WhyChooseSectionProps {
  onScrollToContact: () => void;
}

const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({
  onScrollToContact,
}) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: Users,
      title: "Small Group Focus",
      description:
        "Small batches ensure more personalized attention for each student, leading to better understanding and improved performance.",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: BookOpen,
      title: "Concept-Based Learning",
      description:
        "We focus on building strong fundamentals through concept-based learning rather than rote memorization.",
      color: "text-accent-foreground",
      bgColor: "bg-accent/10",
    },
    {
      icon: Trophy,
      title: "Proven Results",
      description:
        "90%+ of our students achieve A grades. Our track record speaks for itself with consistent excellent results.",
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      icon: Clock,
      title: "Regular Assessments",
      description:
        "Regular tests and assessments help track progress and identify areas that need more attention and improvement.",
      color: "text-primary-light",
      bgColor: "bg-primary-light/10",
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
    <section
      id="why-choose"
      className="py-20 bg-background overflow-x-hidden"
      ref={ref}
    >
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
            Why Choose Us
          </motion.span>
          <h2 className="font-clash font-bold text-3xl md:text-4xl lg:text-5xl mb-6 text-foreground">
            Excellence in
            <span className="block text-primary">Education</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            With 3+ years of dedicated teaching experience and also a teacher at
            Dar-e-Arqam School, Baldia Saeedabad. We provide personalized
            learning that adapts to each student's unique needs and learning
            style. Fees: 1500 per student.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Card className="h-full bg-gradient-card border-border/50 hover:shadow-medium transition-all duration-300 hover:-translate-y-1 group">
                <CardContent className="p-6 text-center">
                  <motion.div
                    className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 5 }}
                  >
                    <feature.icon className={`w-8 h-8 ${feature.color}`} />
                  </motion.div>
                  <h3 className="font-clash font-semibold text-xl mb-3 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="bg-gradient-primary rounded-3xl p-8 md:p-12 text-center text-white mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <div className="text-4xl md:text-5xl font-clash font-bold mb-2">
                3+
              </div>
              <div className="text-lg opacity-90">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <div className="text-4xl md:text-5xl font-clash font-bold mb-2">
                90%+
              </div>
              <div className="text-lg opacity-90">Students Score A Grade</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <div className="text-4xl md:text-5xl font-clash font-bold mb-2">
                50+
              </div>
              <div className="text-lg opacity-90">Happy Students</div>
            </motion.div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <p className="text-lg text-muted-foreground mb-6">
            Ready to see the difference personalized learning can make?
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

export default WhyChooseSection;
