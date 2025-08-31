import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useToast } from "../../hooks/use-toast";

interface ContactSectionProps {}

interface FormData {
  name: string;
  class: string;
  subject: string;
  phone: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  class?: string;
  subject?: string;
  phone?: string;
  email?: string;
}

const ContactSection: React.FC<ContactSectionProps> = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    class: "",
    subject: "",
    phone: "",
    email: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const classOptions = [
    "Nursery",
    "Prep",
    "Class 1",
    "Class 2",
    "Class 3",
    "Class 4",
    "Class 5",
    "Class 6",
    "Class 7",
    "Class 8",
  ];

  const subjectOptions = [
    "All Subjects (Nursery-4th)",
    "Urdu (5th-8th)",
    "English (5th-8th)",
    "Islamiat (5th-8th)",
  ];

  const validateForm = (): boolean => {
    const errors: FormErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      errors.name = "Name is required";
    } else if (formData.name.trim().length < 3) {
      errors.name = "Name must be at least 3 characters";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name.trim())) {
      errors.name = "Name should only contain letters and spaces";
    }

    // Class validation
    if (!formData.class) {
      errors.class = "Please select a class";
    }

    // Subject validation
    if (!formData.subject) {
      errors.subject = "Please select a subject";
    }

    // Phone validation
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else {
      const phoneRegex = /^(\+92|0)3\d{9}$/;
      if (!phoneRegex.test(formData.phone.trim())) {
        errors.phone =
          "Please enter a valid mobile number!";
      }
    }

    // Email validation (optional)
    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        errors.email = "Please enter a valid email address";
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const normalizePhoneNumber = (phone: string): string => {
    // Convert to international format
    if (phone.startsWith("0")) {
      return "+92" + phone.substring(1);
    }
    return phone;
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: "Please correct the errors",
        description: "Check the highlighted fields and try again.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Normalize phone number
      const normalizedPhone = normalizePhoneNumber(formData.phone);

      // Construct WhatsApp message
      const message = `Hello Amna Tution Classes,

Name: ${formData.name}
Class: ${formData.class}
Subject: ${formData.subject}
Phone: ${normalizedPhone}
Email: ${formData.email || "-"}
Message: ${formData.message || "-"}

I want to get my best admission.`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappURL = `https://wa.me/923042262600?text=${encodedMessage}`;

      // Show success message
      toast({
        title: "Form submitted successfully!",
        description: "Redirecting to WhatsApp...",
        variant: "default",
      });

      // Redirect to WhatsApp
      setTimeout(() => {
        window.open(whatsappURL, "_blank");
      }, 1000);

      // Reset form
      setFormData({
        name: "",
        class: "",
        subject: "",
        phone: "",
        email: "",
        message: "",
      });
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "amna@gmail.com",
      link: "mailto:amna@gmail.com",
      color: "text-accent-foreground",
      bgColor: "bg-accent/10",
    },
    {
      icon: Clock,
      title: "Available Hours",
      value: "Morning & Evening",
      color: "text-muted-foreground",
      bgColor: "bg-muted/50",
    },
  ];

  return (
    <section
      id="contact"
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
            Contact Us
          </motion.span>
          <h2 className="font-clash font-bold text-3xl md:text-4xl lg:text-5xl mb-6 text-foreground">
            Get Your Best
            <span className="block text-primary">Admission</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to start your child's academic journey? Fill out the form
            below and we'll contact you within 24 hours. Location: Pakistan,
            Karachi, Baldia, Sector 5-J, Near Allied School.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Card className="bg-gradient-card border-border/50 shadow-medium">
              <CardHeader>
                <h3 className="font-clash font-bold text-2xl text-foreground">
                  Get Your Best Admission
                </h3>
                <p className="text-muted-foreground">
                  Fill in your details and we'll get back to you within 24
                  hours.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <Label
                      htmlFor="name"
                      className="text-foreground font-medium"
                    >
                      Student Name *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      className={`mt-1 ${
                        formErrors.name ? "border-destructive" : ""
                      }`}
                      placeholder="Enter student's full name"
                    />
                    {formErrors.name && (
                      <div className="flex items-center space-x-1 mt-1 text-destructive text-sm">
                        <AlertCircle className="w-4 h-4" />
                        <span>{formErrors.name}</span>
                      </div>
                    )}
                  </div>

                  {/* Class and Subject Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label
                        htmlFor="class"
                        className="text-foreground font-medium"
                      >
                        Class *
                      </Label>
                      <Select
                        value={formData.class}
                        onValueChange={(value) =>
                          handleInputChange("class", value)
                        }
                      >
                        <SelectTrigger
                          className={`mt-1 ${
                            formErrors.class ? "border-destructive" : ""
                          }`}
                        >
                          <SelectValue placeholder="Select class" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border shadow-large z-50">
                          {classOptions.map((option) => (
                            <SelectItem key={option} value={option}>
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {formErrors.class && (
                        <div className="flex items-center space-x-1 mt-1 text-destructive text-sm">
                          <AlertCircle className="w-4 h-4" />
                          <span>{formErrors.class}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <Label
                        htmlFor="subject"
                        className="text-foreground font-medium"
                      >
                        Subject *
                      </Label>
                      <Select
                        value={formData.subject}
                        onValueChange={(value) =>
                          handleInputChange("subject", value)
                        }
                      >
                        <SelectTrigger
                          className={`mt-1 ${
                            formErrors.subject ? "border-destructive" : ""
                          }`}
                        >
                          <SelectValue placeholder="Select subject" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border shadow-large z-50">
                          {subjectOptions.map((option) => (
                            <SelectItem key={option} value={option}>
                              {option}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {formErrors.subject && (
                        <div className="flex items-center space-x-1 mt-1 text-destructive text-sm">
                          <AlertCircle className="w-4 h-4" />
                          <span>{formErrors.subject}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Phone and Email Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label
                        htmlFor="phone"
                        className="text-foreground font-medium"
                      >
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => {
                          if (e.target.value.length <= 11) {
                            handleInputChange("phone", e.target.value);
                          }
                        }}
                        maxLength={11}
                        className={`mt-1 ${
                          formErrors.phone ? "border-destructive" : ""
                        }`}
                        placeholder="03XXX XXX XXX"
                      />
                      {formErrors.phone && (
                        <div className="flex items-center space-x-1 mt-1 text-destructive text-sm">
                          <AlertCircle className="w-4 h-4" />
                          <span>{formErrors.phone}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <Label
                        htmlFor="email"
                        className="text-foreground font-medium"
                      >
                        Email (Optional)
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        className={`mt-1 ${
                          formErrors.email ? "border-destructive" : ""
                        }`}
                        placeholder="your.email@example.com"
                      />
                      {formErrors.email && (
                        <div className="flex items-center space-x-1 mt-1 text-destructive text-sm">
                          <AlertCircle className="w-4 h-4" />
                          <span>{formErrors.email}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Message Field */}
                  <div>
                    <Label
                      htmlFor="message"
                      className="text-foreground font-medium"
                    >
                      Additional Message (Optional)
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) =>
                        handleInputChange("message", e.target.value)
                      }
                      className="mt-1 min-h-[100px]"
                      placeholder="Any specific requirements or questions..."
                    />
                  </div>

                  {/* Submit Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-gradient-primary hover:shadow-glow transition-all duration-300"
                      size="lg"
                    >
                      {isSubmitting ? (
                        "Processing..."
                      ) : (
                        <>
                          <MessageCircle className="w-5 h-5 mr-2" />
                          Submit And Get your Addmission
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              >
                <Card className="bg-gradient-card border-border/50 hover:shadow-medium transition-all duration-300 hover:-translate-y-1 group">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-12 h-12 ${info.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      >
                        <info.icon className={`w-6 h-6 ${info.color}`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground mb-1">
                          {info.title}
                        </h4>
                        {info.link ? (
                          <a
                            href={info.link}
                            target={
                              info.link.startsWith("http") ? "_blank" : "_self"
                            }
                            rel={
                              info.link.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className={`${info.color} hover:underline font-medium`}
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-muted-foreground">{info.value}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {/* Quick Contact Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <Card className="bg-gradient-primary text-white border-0 shadow-glow">
                <CardContent className="p-6 text-center">
                  <CheckCircle className="w-12 h-12 mx-auto mb-4 opacity-80" />
                  <h4 className="font-clash font-bold text-xl mb-2">
                    Quick Response Guaranteed
                  </h4>
                  <p className="opacity-90 mb-4">
                    We respond to all inquiries within 24 hours. Your child's
                    education is our priority.
                  </p>
                  <div className="flex items-center justify-center space-x-4 text-sm opacity-80">
                    <span>📞 24/7 Available</span>
                    <span>•</span>
                    <span>✅ Free Consultation</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
