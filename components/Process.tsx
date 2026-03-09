'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Droplets, Scissors, CheckCircle, Car, X } from 'lucide-react';

const steps = [
  {
    id: 1,
    icon: Search,
    title: 'Inspection',
    description: 'Thorough assessment of paint condition under specialized lighting.',
    image: 'https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 2,
    icon: Droplets,
    title: 'Preparation',
    description: 'Decontamination, clay bar treatment, and multi-stage paint correction.',
    image: 'https://images.unsplash.com/photo-1605810730811-4da9d6095360?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 3,
    icon: Scissors,
    title: 'Installation',
    description: 'Precision cutting and application of premium PPF in a dust-free environment.',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 4,
    icon: CheckCircle,
    title: 'Quality Check',
    description: 'Rigorous inspection of edges, clarity, and adhesion to ensure perfection.',
    image: 'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 5,
    icon: Car,
    title: 'Delivery',
    description: 'Final wipe down, warranty registration, and client handover.',
    image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=600',
  },
];

export default function Process() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="process" className="py-24 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-yellow-500 uppercase mb-3">Our Methodology</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-6">
            The Optum Standard
          </h3>
          <p className="text-lg text-gray-600">
            Perfection takes time. Our meticulous 5-step process ensures flawless installation and long-lasting protection for your vehicle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group bg-white rounded-2xl p-6 shadow-lg shadow-gray-200/50 border border-gray-100 hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-500 text-black rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  {step.id}
                </div>
                <div className="w-14 h-14 bg-yellow-50 text-yellow-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-yellow-600 bg-yellow-50 rounded-full hover:bg-yellow-100 transition-colors"
          >
            View Full Process Details
          </button>
        </div>
      </div>

      {/* Modal for Full Process Details */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors z-10"
              >
                <X size={24} className="text-gray-600" />
              </button>

              <div className="p-8 md:p-12">
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Detailed Installation Workflow</h3>
                <p className="text-gray-600 mb-10">Discover why our studio standards exceed industry norms.</p>

                <div className="space-y-12">
                  {steps.map((step) => (
                    <div key={step.id} className="flex flex-col md:flex-row gap-8 items-center">
                      <div className="w-full md:w-1/3 aspect-video rounded-xl overflow-hidden shadow-md">
                        <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="w-full md:w-2/3">
                        <div className="flex items-center space-x-4 mb-3">
                          <span className="w-8 h-8 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center font-bold">
                            {step.id}
                          </span>
                          <h4 className="text-2xl font-bold text-gray-900">{step.title}</h4>
                        </div>
                        <p className="text-gray-600 leading-relaxed mb-4">
                          {step.description} We utilize state-of-the-art tools and maintain a strictly controlled environment to ensure zero contamination during this critical phase. Unlike roadside shops, our dedicated bays are climate-controlled and dust-free.
                        </p>
                        <ul className="space-y-2">
                          <li className="flex items-center text-sm text-gray-700">
                            <CheckCircle size={16} className="text-green-500 mr-2" />
                            Studio Standard: Controlled Environment
                          </li>
                          <li className="flex items-center text-sm text-gray-700">
                            <CheckCircle size={16} className="text-green-500 mr-2" />
                            Professional Tools Used
                          </li>
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
