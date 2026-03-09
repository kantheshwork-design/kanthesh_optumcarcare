'use client';

import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-yellow-500 uppercase mb-3">Visit Our Studio</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-6">
            Location & Contact
          </h3>
          <p className="text-lg text-gray-600">
            We invite you to visit our state-of-the-art facility to see our work firsthand and discuss your vehicle&apos;s protection needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100 shadow-xl shadow-gray-200/50"
          >
            <h4 className="text-2xl font-bold text-gray-900 mb-8">Get In Touch</h4>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h5 className="text-lg font-bold text-gray-900 mb-1">Studio Address</h5>
                  <p className="text-gray-600 leading-relaxed">
                    1234 Luxury Auto Drive<br />
                    Suite 100<br />
                    Los Angeles, CA 90001
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h5 className="text-lg font-bold text-gray-900 mb-1">Phone</h5>
                  <p className="text-gray-600 leading-relaxed">
                    <a href="tel:+15551234567" className="hover:text-yellow-500 transition-colors">+1 (555) 123-4567</a><br />
                    <span className="text-sm text-gray-500">Call or Text</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h5 className="text-lg font-bold text-gray-900 mb-1">Email</h5>
                  <p className="text-gray-600 leading-relaxed">
                    <a href="mailto:hello@optumcarcare.com" className="hover:text-yellow-500 transition-colors">hello@optumcarcare.com</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h5 className="text-lg font-bold text-gray-900 mb-1">Business Hours</h5>
                  <p className="text-gray-600 leading-relaxed">
                    Monday - Friday: 8:00 AM - 6:00 PM<br />
                    Saturday: 9:00 AM - 2:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-full min-h-[500px] rounded-3xl overflow-hidden shadow-xl shadow-gray-200/50 border border-gray-100"
          >
            {/* Placeholder for Google Maps iframe */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.7152203584424!2d-118.2436849235338!3d34.05223417315694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c648fa1d4803%3A0xdec27bf11f9fd336!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1683141592524!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
