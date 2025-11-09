"use client";

import { CheckCircle2, Users, Target, Zap } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { motion } from "framer-motion";

const features = [
  {
    icon: Users,
    title: "Expert Team",
    description: "Certified professionals with years of experience in IT solutions and installations."
  },
  {
    icon: Target,
    title: "Tailored Solutions",
    description: "Customized IT services designed specifically for your business requirements."
  },
  {
    icon: Zap,
    title: "Quick Response",
    description: "Rapid deployment and fast support response times to keep your business running."
  },
  {
    icon: CheckCircle2,
    title: "Quality Assured",
    description: "Premium equipment and professional installation backed by our service guarantee."
  }
];

export function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-2 bg-[#e31e24]/10 rounded-full">
              <span className="text-[#e31e24]">About Us</span>
            </div>
            <h2 className="text-3xl md:text-4xl text-[#003d7a]">
              Your Trusted IT Partner Since Day One
            </h2>
            <p className="text-gray-600">
              Lamar IT Solutions is a leading provider of comprehensive IT services, 
              specializing in security systems, networking infrastructure, and ongoing technical support.
            </p>
            <p className="text-gray-600">
              We pride ourselves on delivering high-quality solutions that help businesses operate 
              more efficiently and securely. Our team of certified technicians ensures every 
              installation meets the highest standards of excellence.
            </p>
            <div className="space-y-3">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2 className="h-6 w-6 text-[#e31e24] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Professional installation and configuration</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2 className="h-6 w-6 text-[#e31e24] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Premium quality equipment and materials</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2 className="h-6 w-6 text-[#e31e24] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Comprehensive after-sales support</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2 className="h-6 w-6 text-[#e31e24] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">Competitive pricing and flexible packages</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Content - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-6"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="bg-[#003d7a] border-0 text-white">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-2">500+</div>
                  <div className="text-sm opacity-90">Projects Completed</div>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="bg-[#e31e24] border-0 text-white">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-2">100%</div>
                  <div className="text-sm opacity-90">Client Satisfaction</div>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="bg-[#e31e24] border-0 text-white">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-2">24/7</div>
                  <div className="text-sm opacity-90">Support Available</div>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="bg-[#003d7a] border-0 text-white">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-2">10+</div>
                  <div className="text-sm opacity-90">Years Experience</div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>

        {/* Why Choose Us */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6 text-center">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-14 h-14 bg-[#003d7a]/10 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <Icon className="h-7 w-7 text-[#003d7a]" />
                    </motion.div>
                    <h3 className="text-[#003d7a] mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

