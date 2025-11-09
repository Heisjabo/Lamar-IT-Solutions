"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { 
  Camera, 
  Network, 
  Wrench, 
  Server, 
  Shield, 
  MonitorSmartphone,
  Cable,
  HardDrive
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "framer-motion";

const services = [
  {
    icon: Camera,
    title: "CCTV Installation",
    description: "Professional security camera installation and setup for homes and businesses. Complete surveillance solutions with remote monitoring capabilities.",
    image: "https://images.unsplash.com/photo-1669049515462-6ab71c151720?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMGNhbWVyYSUyMGluc3RhbGxhdGlvbnxlbnwxfHx8fDE3NjEzMjMxNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    icon: Network,
    title: "Networking Solutions",
    description: "Complete network infrastructure design, installation, and configuration. We provide enterprise-grade networking equipment and setup.",
    image: "https://images.unsplash.com/photo-1548544027-1a96c4c24c7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZXR3b3JrJTIwc2VydmVyJTIwcm9vbXxlbnwxfHx8fDE3NjEyNTU1MDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    description: "Ongoing maintenance and technical support for all your IT systems. Regular check-ups and prompt issue resolution to minimize downtime.",
    image: "https://images.unsplash.com/photo-1618171889969-0feeb769fe78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJVCUyMHN1cHBvcnQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MTI4MTg4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    icon: Server,
    title: "Server Solutions",
    description: "Server installation, configuration, and management. Cloud and on-premise server solutions tailored to your business needs.",
    image: "https://images.unsplash.com/photo-1758525589763-b9ad2a75bfe8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG5ldHdvcmtpbmclMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzYxMzIzMTc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Protect your business with comprehensive security solutions including firewalls, antivirus, and security audits.",
    image: ""
  },
  {
    icon: MonitorSmartphone,
    title: "Smart Systems Integration",
    description: "Integration of smart office and home automation systems for enhanced efficiency and control.",
    image: ""
  },
  {
    icon: Cable,
    title: "Structured Cabling",
    description: "Professional structured cabling services for data, voice, and video networks. Clean and organized cable management.",
    image: ""
  },
  {
    icon: HardDrive,
    title: "Data Backup Solutions",
    description: "Reliable data backup and recovery systems to protect your critical business information from loss.",
    image: ""
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-[#003d7a]/10 rounded-full mb-4">
            <span className="text-[#003d7a]">What We Offer</span>
          </div>
          <h2 className="text-3xl md:text-4xl text-[#003d7a] mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive IT solutions designed to meet all your technology needs, 
            from installation to ongoing support.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card 
                  className="border-gray-200 hover:border-[#003d7a] transition-all hover:shadow-lg group h-full"
                >
                  <CardHeader>
                    {service.image && (
                      <div className="mb-4 rounded-lg overflow-hidden">
                        <ImageWithFallback 
                          src={service.image} 
                          alt={service.title}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="w-12 h-12 bg-[#003d7a] rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#e31e24] transition-colors">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-[#003d7a]">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600">
                      {service.description}
                    </CardDescription>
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

