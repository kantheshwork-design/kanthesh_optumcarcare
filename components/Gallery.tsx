'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { MoveHorizontal } from 'lucide-react';

const transformations = [
  {
    id: 1,
    title: 'Paint Correction & Ceramic Coating',
    before: 'https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&q=80&w=1200', // Using placeholder images
    after: 'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 2,
    title: 'Full Body PPF Installation',
    before: 'https://images.unsplash.com/photo-1605810730811-4da9d6095360?auto=format&fit=crop&q=80&w=1200',
    after: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=1200',
  },
];

export default function Gallery() {
  const [sliderPositions, setSliderPositions] = useState<Record<number, number>>({ 1: 50, 2: 50 });

  const handleSliderChange = (id: number, value: number) => {
    setSliderPositions((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <section id="gallery" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-yellow-500 uppercase mb-3">The Transformation</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-6">
            Before & After Results
          </h3>
          <p className="text-lg text-gray-600">
            Slide to see the dramatic difference our premium detailing and protection services make.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {transformations.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="flex flex-col"
            >
              <h4 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h4>
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl group cursor-ew-resize">
                {/* After Image (Base) */}
                <img
                  src={item.after}
                  alt="After"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Before Image (Clipped) */}
                <div
                  className="absolute inset-0 w-full h-full overflow-hidden"
                  style={{ clipPath: `polygon(0 0, ${sliderPositions[item.id]}% 0, ${sliderPositions[item.id]}% 100%, 0 100%)` }}
                >
                  <img
                    src={item.before}
                    alt="Before"
                    className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125" // Added filters to simulate 'before' look for placeholder
                  />
                </div>

                {/* Slider Handle */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                  style={{ left: `calc(${sliderPositions[item.id]}% - 2px)` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-yellow-500">
                    <MoveHorizontal size={20} />
                  </div>
                </div>

                {/* Range Input (Invisible) */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPositions[item.id]}
                  onChange={(e) => handleSliderChange(item.id, Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                />

                {/* Labels */}
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase">
                  Before
                </div>
                <div className="absolute top-4 right-4 bg-yellow-500/80 backdrop-blur-md text-black px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase z-0">
                  After
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
