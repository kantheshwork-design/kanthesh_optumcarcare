'use client';

import { motion } from 'motion/react';
import { CheckCircle2, XCircle } from 'lucide-react';

const comparisons = [
  {
    feature: 'Environment',
    roadside: 'Dusty, open-air or poorly lit garages',
    optum: 'Climate-controlled, dust-free studio bays',
  },
  {
    feature: 'Installation Quality',
    roadside: 'Visible edges, stretch marks, and bubbles',
    optum: 'Seamless, wrapped edges, virtually invisible',
  },
  {
    feature: 'Film Quality',
    roadside: 'Cheap, unbranded films that yellow quickly',
    optum: 'Premium, self-healing, optically clear TPU',
  },
  {
    feature: 'Warranty',
    roadside: 'Verbal promises, no official backing',
    optum: 'Up to 10-year manufacturer warranty',
  },
  {
    feature: 'Precision',
    roadside: 'Hand-cut on the car, risking paint damage',
    optum: 'Computer-cut patterns for exact fitment',
  },
];

export default function Comparison() {
  return (
    <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4b5563 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-yellow-400 uppercase mb-3">The True Cost of Cheap PPF</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Roadside vs. Premium Studio
          </h3>
          <p className="text-lg text-gray-400">
            When it comes to protecting your investment, cutting corners often leads to costly paint damage and premature film failure.
          </p>
        </div>

        <div className="bg-gray-800/50 backdrop-blur-xl rounded-3xl border border-gray-700 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-3 bg-gray-800/80 border-b border-gray-700">
            <div className="p-6 text-left font-bold text-gray-400 uppercase tracking-wider text-sm">Feature</div>
            <div className="p-6 text-center font-bold text-red-400 uppercase tracking-wider text-sm border-l border-gray-700">Roadside Shops</div>
            <div className="p-6 text-center font-bold text-yellow-400 uppercase tracking-wider text-sm border-l border-gray-700 bg-yellow-900/20">Optum Studio</div>
          </div>

          <div className="divide-y divide-gray-700/50">
            {comparisons.map((item, index) => (
              <motion.div
                key={item.feature}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="grid grid-cols-3 hover:bg-gray-800/30 transition-colors"
              >
                <div className="p-6 flex items-center font-medium text-gray-300">
                  {item.feature}
                </div>
                <div className="p-6 flex flex-col items-center justify-center text-center border-l border-gray-700 text-gray-400">
                  <XCircle className="text-red-500 mb-2" size={24} />
                  <span className="text-sm">{item.roadside}</span>
                </div>
                <div className="p-6 flex flex-col items-center justify-center text-center border-l border-gray-700 bg-yellow-900/10 text-white">
                  <CheckCircle2 className="text-yellow-500 mb-2" size={24} />
                  <span className="text-sm font-medium">{item.optum}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
