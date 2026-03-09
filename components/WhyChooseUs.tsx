'use client';

import { motion } from 'motion/react';
import { Award, ShieldCheck, BadgeCheck, Crosshair, Building2 } from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: 'Certified Installers',
    description: 'Factory-trained technicians with years of experience in luxury vehicle protection.',
  },
  {
    icon: ShieldCheck,
    title: 'Premium Imported Materials',
    description: 'We exclusively use top-tier, globally recognized brands for PPF and coatings.',
  },
  {
    icon: BadgeCheck,
    title: 'Warranty Protection',
    description: 'Up to 10 years manufacturer warranty against yellowing, cracking, and peeling.',
  },
  {
    icon: Crosshair,
    title: 'Precision Installation',
    description: 'Computer-cut patterns and meticulous hand-finishing for seamless, invisible edges.',
  },
  {
    icon: Building2,
    title: 'Luxury Studio Environment',
    description: 'Climate-controlled, dust-free bays designed specifically for flawless application.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-yellow-500 uppercase mb-3">The Optum Difference</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-6">
            Why Choose Our Studio
          </h3>
          <p className="text-lg text-gray-600">
            We don&apos;t just apply film; we engineer protection. Our commitment to excellence sets us apart in the automotive care industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-yellow-500 group-hover:text-black transition-all duration-300 shadow-sm">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-yellow-500 transition-colors">
                  {reason.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
