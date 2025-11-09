"use client";

import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import Image from "next/image";

const WHATSAPP_NUMBER = "+250781141080";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#003d7a] text-white">
      <div className="max-w-[1200px] mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Image 
              src="/assets/logo.png" 
              alt="Lamar IT Solutions" 
              width={64} 
              height={64}
              className="h-16 w-auto"
            />
            <p className="text-sm text-gray-300">
              Empowering Businesses with Technology, Expert Tech support & solutions.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#e31e24] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#e31e24] transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#e31e24] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#e31e24] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <button 
                  onClick={() => scrollToSection("home")}
                  className="hover:text-[#e31e24] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("services")}
                  className="hover:text-[#e31e24] transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("about")}
                  className="hover:text-[#e31e24] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-[#e31e24] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>CCTV Installation</li>
              <li>Networking Solutions</li>
              <li>IT Maintenance</li>
              <li>Server Solutions</li>
              <li>Cybersecurity</li>
              <li>Smart Systems</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <Phone className="h-5 w-5 flex-shrink-0 text-[#e31e24]" />
                <div>{WHATSAPP_NUMBER}</div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 flex-shrink-0 text-[#e31e24]" />
                <div>info@lamaritsolutions.com</div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 flex-shrink-0 text-[#e31e24]" />
                <div>
                  KN 76, Nyarugenge<br />
                  Kigali, Rwanda
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-300">
            <div>
              © {currentYear} Lamar IT Solutions. All rights reserved.
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#e31e24] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#e31e24] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#e31e24] transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

