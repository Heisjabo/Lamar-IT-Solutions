"use client";

import { Button } from "./ui/button";
import { ArrowRight, Shield, Clock, Award } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative pt-28 pb-20 overflow-hidden bg-white">
      {/* Artistic Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Sketchy circles */}
        <svg className="absolute top-20 right-10 w-64 h-64 opacity-10" viewBox="0 0 200 200">
          <motion.circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke="#003d7a"
            strokeWidth="2"
            strokeDasharray="5,5"
            initial={{ pathLength: 0, rotate: 0 }}
            animate={{ pathLength: 1, rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            cx="100"
            cy="100"
            r="60"
            fill="none"
            stroke="#e31e24"
            strokeWidth="1.5"
            initial={{ pathLength: 0, rotate: 0 }}
            animate={{ pathLength: 1, rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
        </svg>

        {/* Sketchy lines */}
        <svg className="absolute bottom-10 left-10 w-96 h-96 opacity-10" viewBox="0 0 200 200">
          <motion.path
            d="M 10 100 Q 50 10, 100 100 T 190 100"
            fill="none"
            stroke="#003d7a"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.path
            d="M 10 120 Q 50 30, 100 120 T 190 120"
            fill="none"
            stroke="#e31e24"
            strokeWidth="1.5"
            strokeDasharray="3,3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse" }}
          />
        </svg>

        {/* Abstract shapes */}
        <motion.div
          className="absolute top-40 left-1/4 w-32 h-32 border-2 border-[#003d7a]/20 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-40 right-1/4 w-24 h-24 border-2 border-[#e31e24]/20"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-[1200px] mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Center Content with Artistic Background */}
          <div className="text-center space-y-6 relative">
            {/* Sketchy background behind text */}
            <div className="absolute inset-0 -z-10">
              <svg className="w-full h-full" viewBox="0 0 800 600" preserveAspectRatio="none">
                <motion.path
                  d="M 50 300 Q 200 150, 400 280 T 750 320 Q 600 450, 400 340 T 50 300"
                  fill="#003d7a"
                  fillOpacity="0.03"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                <motion.path
                  d="M 100 250 Q 250 100, 450 230 T 700 270"
                  fill="none"
                  stroke="#e31e24"
                  strokeWidth="3"
                  strokeOpacity="0.1"
                  strokeDasharray="10,10"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.5, ease: "easeInOut", delay: 0.3 }}
                />
              </svg>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block px-4 py-2 bg-[#e31e24]/10 rounded-full"
            >
              <span className="text-[#e31e24]">Your Trusted IT Partner</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl text-[#003d7a]"
            >
              Empowering Businesses with Technology
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg text-gray-600 max-w-3xl mx-auto"
            >
              Expert Tech support & solutions. From CCTV installation to networking equipment 
              and ongoing maintenance, Lamar IT Solutions provides comprehensive technology 
              services to keep your business secure and connected.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                onClick={() => scrollToSection("contact")}
                className="bg-[#e31e24] hover:bg-[#c41a20] text-white"
                size="lg"
              >
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                onClick={() => scrollToSection("services")}
                variant="outline"
                size="lg"
                className="border-[#003d7a] text-[#003d7a] hover:bg-[#003d7a] hover:text-white"
              >
                Our Services
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-[#003d7a]/10 rounded-full flex items-center justify-center mb-3">
                  <Shield className="h-8 w-8 text-[#003d7a]" />
                </div>
                <span className="text-sm text-gray-600">Secure & Reliable</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-[#e31e24]/10 rounded-full flex items-center justify-center mb-3">
                  <Clock className="h-8 w-8 text-[#e31e24]" />
                </div>
                <span className="text-sm text-gray-600">24/7 Support</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-[#003d7a]/10 rounded-full flex items-center justify-center mb-3">
                  <Award className="h-8 w-8 text-[#003d7a]" />
                </div>
                <span className="text-sm text-gray-600">Expert Team</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#003d7a]/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </section>
  );
}

