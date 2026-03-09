'use client';

import { motion } from 'motion/react';
import { Shield, Droplets, Sun, Zap } from 'lucide-react';

const benefits = [
  {
    icon: Shield,
    title: 'Rock Chip Resistance',
    description: 'Absorbs impacts from road debris, preventing costly paint damage and preserving your factory finish.',
  },
  {
    icon: Zap,
    title: 'Self-Healing Technology',
    description: 'Minor scratches and swirl marks disappear with heat from the sun or warm water.',
  },
  {
    icon: Sun,
    title: 'UV Protection',
    description: 'Blocks harmful ultraviolet rays that cause paint fading, oxidation, and discoloration over time.',
  },
  {
    icon: Droplets,
    title: 'Stain Resistance',
    description: 'Repels bird droppings, bug splatter, and tree sap, making cleaning effortless.',
  },
];

export default function Educational() {
  return (
    <section className="py-24 bg-gray-900 text-white overflow-hidden relative">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-[128px] animate-blob" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] animate-blob animation-delay-2000" />
        <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-[128px] animate-blob animation-delay-4000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-yellow-400 uppercase mb-3">Why Invest in PPF?</h2>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
              The Ultimate Armor <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">For Your Vehicle</span>
            </h3>
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              Paint Protection Film (PPF) is a virtually invisible urethane layer that protects your vehicle&apos;s paint from everyday damages. It&apos;s the only solution that physically prevents rock chips and scratches while maintaining a flawless gloss.
            </p>
            
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    className="w-12 h-12 rounded-full border-2 border-gray-900 object-cover"
                    src={`https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=100&h=100&fit=crop&crop=faces&sat=-100`}
                    alt="Customer"
                  />
                ))}
              </div>
              <div className="text-sm text-gray-400">
                <span className="text-white font-bold block">500+ Vehicles</span>
                Protected this year
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors group"
                >
                  <div className="w-14 h-14 bg-yellow-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-yellow-400" size={28} />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3">{benefit.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
