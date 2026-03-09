'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    carModel: '',
    service: '',
    date: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="booking" className="py-24 bg-gray-900 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=2070"
          alt="Studio Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/90 to-gray-900/50" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-yellow-400 uppercase mb-3">Reserve Your Spot</h2>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
              Book Your Premium <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Studio Experience</span>
            </h3>
            <p className="text-lg text-gray-400 mb-10 leading-relaxed">
              Our schedule fills up quickly. Secure your appointment today for a consultation or service. We&apos;ll review your vehicle and discuss the best protection options.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/20">
                  <Calendar className="text-yellow-400" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">Flexible Scheduling</h4>
                  <p className="text-gray-400 text-sm">Choose a date that works for you. We&apos;ll confirm availability within 24 hours.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/20">
                  <Clock className="text-yellow-400" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">Expert Consultation</h4>
                  <p className="text-gray-400 text-sm">Every booking includes a free 30-minute paint inspection and consultation.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/20">
                  <MapPin className="text-yellow-400" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">Secure Facility</h4>
                  <p className="text-gray-400 text-sm">Your vehicle stays in our fully insured, climate-controlled, 24/7 monitored studio.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-white/20 shadow-2xl relative overflow-hidden"
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/30">
                  <CheckCircle2 size={40} />
                </div>
                <h4 className="text-3xl font-bold text-white mb-4">Request Received</h4>
                <p className="text-lg text-gray-300 max-w-sm mx-auto">
                  Thank you, {formData.name.split(' ')[0]}. Our team will contact you shortly to confirm your appointment.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="b-name" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                    <input
                      type="text"
                      id="b-name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-700 text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all placeholder-gray-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="b-phone" className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      id="b-phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-700 text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all placeholder-gray-500"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="b-car" className="block text-sm font-medium text-gray-300 mb-2">Car Make & Model</label>
                  <input
                    type="text"
                    id="b-car"
                    required
                    value={formData.carModel}
                    onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-700 text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all placeholder-gray-500"
                    placeholder="e.g., Tesla Model S Plaid"
                  />
                </div>

                <div>
                  <label htmlFor="b-service" className="block text-sm font-medium text-gray-300 mb-2">Service Required</label>
                  <select
                    id="b-service"
                    required
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-700 text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all appearance-none"
                  >
                    <option value="" disabled className="text-gray-500">Select a service...</option>
                    <option value="ppf">Paint Protection Film (PPF)</option>
                    <option value="ceramic">Ceramic Coating</option>
                    <option value="correction">Paint Correction</option>
                    <option value="detailing">Premium Detailing</option>
                    <option value="wrap">Car Wrapping</option>
                    <option value="consultation">General Consultation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="b-date" className="block text-sm font-medium text-gray-300 mb-2">Preferred Date</label>
                  <input
                    type="date"
                    id="b-date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-700 text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all [color-scheme:dark]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-500 text-black font-bold py-4 rounded-xl hover:bg-yellow-400 transition-colors flex items-center justify-center space-x-2 mt-8 shadow-lg shadow-yellow-500/20"
                >
                  <span>Request Appointment</span>
                  <ChevronRight size={20} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
