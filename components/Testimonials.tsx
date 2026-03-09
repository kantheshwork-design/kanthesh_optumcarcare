'use client';

import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Michael T.',
    car: 'Porsche 911 GT3',
    text: 'The attention to detail at Optum is unmatched. They applied full body PPF to my GT3 and the edges are completely invisible. The ceramic coating makes washing a breeze. Highly recommended for any enthusiast.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150&crop=faces',
  },
  {
    id: 2,
    name: 'Sarah L.',
    car: 'Range Rover Sport',
    text: 'I brought in my new Range Rover straight from the dealership. The team explained the entire process and helped me choose the right protection package. The car looks better than the day I bought it!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150&crop=faces',
  },
  {
    id: 3,
    name: 'David R.',
    car: 'BMW M4 Competition',
    text: 'Had my M4 wrapped in satin black with ceramic coating on top. The finish is absolutely flawless. The studio environment is incredibly clean and professional. Worth every penny.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150&crop=faces',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-yellow-500 uppercase mb-3">Client Experiences</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-6">
            Trusted by Enthusiasts
          </h3>
          <p className="text-lg text-gray-600">
            Don&apos;t just take our word for it. Hear what our clients have to say about their Optum experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-gray-50 rounded-3xl p-8 relative hover:shadow-xl hover:shadow-gray-200/50 transition-shadow duration-300 border border-gray-100"
            >
              <Quote className="absolute top-6 right-6 text-gray-200" size={48} />
              
              <div className="flex text-yellow-400 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed mb-8 relative z-10 italic">
                &quot;{testimonial.text}&quot;
              </p>

              <div className="flex items-center space-x-4 mt-auto">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.car}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
