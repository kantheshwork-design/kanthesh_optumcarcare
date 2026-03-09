'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    id: 'ppf',
    title: 'PPF Protection',
    description: 'Self-healing, invisible shield against rock chips, scratches, and environmental damage.',
    image: 'https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'ceramic',
    title: 'Ceramic Coating',
    description: 'Long-lasting hydrophobic protection, extreme gloss, and easier maintenance.',
    image: 'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'correction',
    title: 'Paint Correction',
    description: 'Remove swirl marks, scratches, and oxidation to restore flawless factory finish.',
    image: 'https://images.unsplash.com/photo-1605810730811-4da9d6095360?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'interior',
    title: 'Interior Detailing',
    description: 'Deep cleaning, leather conditioning, and fabric protection for a pristine cabin.',
    image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'wrapping',
    title: 'Car Wrapping',
    description: 'Transform your vehicle&apos;s appearance with premium vinyl color change wraps.',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'detailing',
    title: 'Premium Detailing',
    description: 'Meticulous hand wash, decontamination, and finishing for show-car results.',
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=800',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-yellow-500 uppercase mb-3">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-6">
            Premium Protection Services
          </h3>
          <p className="text-lg text-gray-600">
            We offer industry-leading solutions to protect, enhance, and maintain your vehicle&apos;s appearance to the highest standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-xl shadow-gray-200/50 aspect-[4/5] flex flex-col justify-end"
            >
              {/* Background Image with Zoom Effect */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h4 className="text-2xl font-bold text-white mb-3">{service.title}</h4>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {service.description}
                </p>
                <a
                  href={`#${service.id}`}
                  className="inline-flex items-center space-x-2 text-yellow-400 font-medium hover:text-yellow-300 transition-colors"
                >
                  <span>Explore Service</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
