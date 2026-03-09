'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, CheckCircle2 } from 'lucide-react';

const questions = [
  {
    id: 1,
    question: 'Is your car new or used?',
    options: ['Brand New', 'Lightly Used', 'Older Vehicle'],
  },
  {
    id: 2,
    question: 'What protection are you interested in?',
    options: ['Paint Protection Film (PPF)', 'Ceramic Coating', 'Both', 'Not Sure'],
  },
  {
    id: 3,
    question: 'What is your car type?',
    options: ['Sedan / Coupe', 'SUV / Crossover', 'Truck', 'Exotic / Sports Car'],
  },
];

export default function Quiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', carModel: '' });

  const handleOptionSelect = (option: string) => {
    setAnswers({ ...answers, [currentStep]: option });
    setTimeout(() => {
      setCurrentStep((prev) => prev + 1);
    }, 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Handle form submission logic here
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-yellow-50 blur-[120px]" />
        <div className="absolute top-[60%] -left-[10%] w-[40%] h-[40%] rounded-full bg-gray-50 blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold tracking-widest text-yellow-500 uppercase mb-3">Find Your Perfect Match</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Get a Personalized Protection Plan
          </h3>
          <p className="mt-4 text-gray-600">Answer a few quick questions to discover the best services for your vehicle.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl shadow-gray-200/50 border border-gray-100 p-8 md:p-12 min-h-[400px] flex flex-col justify-center relative">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              currentStep < questions.length ? (
                <motion.div
                  key={`question-${currentStep}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full"
                >
                  <div className="mb-8">
                    <span className="text-sm font-medium text-gray-400 mb-2 block">
                      Question {currentStep + 1} of {questions.length}
                    </span>
                    <h4 className="text-2xl md:text-3xl font-bold text-gray-900">
                      {questions[currentStep].question}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {questions[currentStep].options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionSelect(option)}
                        className={`p-6 rounded-xl border-2 text-left transition-all duration-200 flex items-center justify-between group ${
                          answers[currentStep] === option
                            ? 'border-yellow-500 bg-yellow-50 text-yellow-900'
                            : 'border-gray-100 hover:border-yellow-200 hover:bg-gray-50 text-gray-700'
                        }`}
                      >
                        <span className="font-medium">{option}</span>
                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${
                           answers[currentStep] === option ? 'border-yellow-500 bg-yellow-500' : 'border-gray-300 group-hover:border-yellow-400'
                        }`}>
                          {answers[currentStep] === option && <div className="w-2 h-2 bg-white rounded-full" />}
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-md mx-auto"
                >
                  <div className="text-center mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-2">Almost Done!</h4>
                    <p className="text-gray-600">Where should we send your personalized recommendation?</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div>
                      <label htmlFor="carModel" className="block text-sm font-medium text-gray-700 mb-1">Car Make & Model</label>
                      <input
                        type="text"
                        id="carModel"
                        required
                        value={formData.carModel}
                        onChange={(e) => setFormData({ ...formData, carModel: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition-all"
                        placeholder="e.g., Porsche 911 GT3"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-yellow-500 text-black font-bold py-4 rounded-xl hover:bg-yellow-400 transition-colors flex items-center justify-center space-x-2 mt-6"
                    >
                      <span>Get My Recommendation</span>
                      <ChevronRight size={20} />
                    </button>
                  </form>
                </motion.div>
              )
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h4 className="text-3xl font-bold text-gray-900 mb-4">Thank You, {formData.name.split(' ')[0]}!</h4>
                <p className="text-lg text-gray-600 max-w-md mx-auto">
                  We&apos;ve received your details. Our protection specialist will contact you shortly with a personalized plan for your {formData.carModel}.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress Bar */}
          {!isSubmitted && currentStep < questions.length && (
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-100 rounded-b-3xl overflow-hidden">
              <motion.div
                className="h-full bg-yellow-500"
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep) / questions.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
