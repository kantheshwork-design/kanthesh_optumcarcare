'use client';

import { Facebook, Instagram, Youtube, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 py-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="flex flex-col items-start leading-none group mb-6">
              <div className="text-3xl font-black tracking-tighter flex items-center">
                <span className="text-yellow-500">OPT</span>
                <span className="text-white">UM</span>
              </div>
              <span className="text-[0.65rem] font-bold tracking-[0.3em] mt-1 text-white">
                CAR CARE
              </span>
            </a>
            <p className="text-sm text-gray-400 leading-relaxed">
              The premier destination for automotive protection and detailing. We specialize in Paint Protection Film, Ceramic Coatings, and high-end vehicle care.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors">
                <Youtube size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-sm hover:text-yellow-400 transition-colors">Our Services</a></li>
              <li><a href="#process" className="text-sm hover:text-yellow-400 transition-colors">The Process</a></li>
              <li><a href="#why-us" className="text-sm hover:text-yellow-400 transition-colors">Why Choose Us</a></li>
              <li><a href="#gallery" className="text-sm hover:text-yellow-400 transition-colors">Before & After Gallery</a></li>
              <li><a href="#contact" className="text-sm hover:text-yellow-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm hover:text-yellow-400 transition-colors">Paint Protection Film (PPF)</a></li>
              <li><a href="#" className="text-sm hover:text-yellow-400 transition-colors">Ceramic Coating</a></li>
              <li><a href="#" className="text-sm hover:text-yellow-400 transition-colors">Paint Correction</a></li>
              <li><a href="#" className="text-sm hover:text-yellow-400 transition-colors">Interior Detailing</a></li>
              <li><a href="#" className="text-sm hover:text-yellow-400 transition-colors">Car Wrapping</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li>1234 Luxury Auto Drive</li>
              <li>Suite 100</li>
              <li>Los Angeles, CA 90001</li>
              <li className="pt-2">
                <a href="tel:+15551234567" className="hover:text-yellow-400 transition-colors">+1 (555) 123-4567</a>
              </li>
              <li>
                <a href="mailto:hello@optumcarcare.com" className="hover:text-yellow-400 transition-colors">hello@optumcarcare.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Optum Car Care. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
