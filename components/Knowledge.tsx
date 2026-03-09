'use client';

import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const features = [
  'Preserves Factory Paint Value',
  'Prevents Costly Repaints',
  'Maintains Showroom Gloss',
  'Easier Maintenance & Washing',
  'Protects Against Environmental Fallout',
  'Enhances Resale Value',
];

export default function Knowledge() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&q=80&w=1200"
                alt="PPF Application"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-xs hidden md:block"
            >
              <div className="flex items-center space-x-4 mb-2">
                <div className="text-4xl font-bold text-yellow-500">10yr</div>
                <div className="text-sm font-medium text-gray-600 leading-tight">
                  Manufacturer <br /> Warranty
                </div>
              </div>
              <p className="text-xs text-gray-500">Guaranteed against yellowing, cracking, or peeling.</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-yellow-500 uppercase mb-3">The Science of Protection</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-6 leading-tight">
              Why Modern Vehicles Need PPF
            </h3>
            
            <div className="space-y-6 text-lg text-gray-600 mb-10">
              <p>
                Modern automotive paint is thinner and softer than ever before due to environmental regulations. This makes your vehicle highly susceptible to rock chips, scratches, and chemical etching from day one.
              </p>
              <p>
                Paint Protection Film (PPF) acts as a sacrificial layer, absorbing impacts that would otherwise permanently damage your clear coat. It&apos;s a proactive investment that saves thousands in potential repainting costs while keeping your car looking brand new.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <CheckCircle2 className="text-yellow-500 flex-shrink-0" size={20} />
                  <span className="text-gray-800 font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-12">
              <a
                href="#process"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-colors shadow-lg"
              >
                Learn Our Process
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
