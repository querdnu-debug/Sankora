import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, ArrowLeft, School, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Signup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    continent: '',
    country: '',
    university: '',
    level: ''
  });

  const levels = ["Master's", "PhD / Doctorate", "Undergrad", "Researcher"];

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="bg-background-dark min-h-screen flex flex-col font-sans transition-colors duration-300 relative overflow-hidden">
      {/* Navigation */}
      <nav className="w-full px-6 py-4 flex justify-between items-center z-50 fixed top-0 left-0 bg-transparent backdrop-blur-sm">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-lexend font-bold text-xl">
            S
          </div>
          <span className="text-xl font-bold tracking-tight text-white font-lexend">Sankora</span>
        </Link>
        <div className="flex gap-4">
          <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-primary transition-colors">
            Log in
          </Link>
          <button className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-full hover:bg-primary-hover transition-all shadow-lg shadow-primary/30">
            Help
          </button>
        </div>
      </nav>

      <main className="flex-grow flex items-center justify-center p-4 pt-20 relative z-10">
        {/* Background Gradients */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-5xl bg-surface-dark rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-white/5 h-[700px]"
        >
          {/* Left Panel - Hero Image/Info */}
          <div className="hidden md:flex md:w-5/12 bg-black relative flex-col justify-between p-10 overflow-hidden group">
            <div className="absolute inset-0 opacity-40">
              <img
                alt="Academic background"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/90"></div>
            </div>

            <div className="relative z-10">
              <p className="text-primary font-medium tracking-wider text-sm mb-2 uppercase">Academic Excellence</p>
              <h2 className="text-3xl lg:text-4xl font-lexend text-white leading-tight font-semibold">
                Accelerate your <br />
                <span className="text-primary italic">research</span> thesis.
              </h2>
            </div>

            <div className="relative z-10 space-y-6">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
                <Sparkles size={20} className="text-primary mt-1" />
                <div>
                  <h4 className="text-white font-medium text-sm">AI-Powered Analysis</h4>
                  <p className="text-gray-400 text-xs mt-1">Deep semantic understanding of your source materials.</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full border-2 border-black bg-gray-600"></div>
                  <div className="w-8 h-8 rounded-full border-2 border-black bg-gray-500"></div>
                  <div className="w-8 h-8 rounded-full border-2 border-black bg-gray-400"></div>
                </div>
                <span>Joined by 10,000+ researchers</span>
              </div>
            </div>
          </div>

          {/* Right Panel - Form */}
          <div className="w-full md:w-7/12 p-8 md:p-12 flex flex-col bg-[#121212]">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-lexend font-semibold text-white">Profile Setup</h3>
                <span className="text-sm text-gray-400 font-medium">Step {step} of 3</span>
              </div>
              <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(211,105,29,0.5)]"
                  initial={{ width: "33.33%" }}
                  animate={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex-grow flex flex-col justify-center space-y-6">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="space-y-1">
                      <h4 className="text-lg font-medium text-gray-200">Where are you studying?</h4>
                      <p className="text-sm text-gray-400">We tailor resources based on your academic region.</p>
                    </div>

                    <div className="space-y-5">
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-300">Continent</label>
                        <div className="relative">
                          <select
                            className="block w-full rounded-lg border-gray-700 bg-[#1E1E1E] text-white shadow-sm focus:border-primary focus:ring-primary sm:text-sm py-3 px-4 appearance-none outline-none"
                            value={formData.continent}
                            onChange={(e) => setFormData({ ...formData, continent: e.target.value })}
                          >
                            <option disabled value="">Select your continent</option>
                            <option value="europe">Europe</option>
                            <option value="namerica">North America</option>
                            <option value="samerica">South America</option>
                            <option value="asia">Asia</option>
                            <option value="africa">Africa</option>
                            <option value="oceania">Oceania</option>
                          </select>
                          <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-300">University / Institution</label>
                        <div className="relative">
                          <input
                            type="text"
                            className="block w-full rounded-lg border-gray-700 bg-[#1E1E1E] text-white pl-11 focus:border-primary focus:ring-primary sm:text-sm py-3 outline-none border"
                            placeholder="e.g. Sorbonne Université"
                            value={formData.university}
                            onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                          />
                          <School size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-300">Current Level</label>
                        <div className="grid grid-cols-2 gap-3">
                          {levels.map((level) => (
                            <button
                              key={level}
                              onClick={() => setFormData({ ...formData, level })}
                              className={`p-3 text-center rounded-lg border transition-all text-sm font-medium ${formData.level === level
                                  ? 'border-primary bg-primary/5 text-primary'
                                  : 'border-gray-700 bg-[#1E1E1E] text-gray-400 hover:bg-[#252525]'
                                }`}
                            >
                              {level}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="space-y-1">
                      <h4 className="text-lg font-medium text-gray-200">What is your field of research?</h4>
                      <p className="text-sm text-gray-400">This helps us recommend the right academic databases.</p>
                    </div>
                    {/* Placeholder for fields */}
                    <div className="grid grid-cols-1 gap-4">
                      {["Social Sciences", "Natural Sciences", "Formal Sciences", "Applied Sciences"].map(field => (
                        <button key={field} className="w-full p-4 rounded-xl border border-gray-700 bg-[#1E1E1E] text-left hover:border-primary transition-all text-gray-300">
                          {field}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="text-center space-y-6"
                  >
                    <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check size={40} className="text-primary" />
                    </div>
                    <h4 className="text-2xl font-lexend font-bold text-white">All Set!</h4>
                    <p className="text-gray-400 max-w-sm mx-auto">
                      Your profile is ready. Let's dive into your academic workspace and start building your thesis.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-gray-800 pt-6">
              <button
                onClick={handleBack}
                disabled={step === 1}
                className={`text-sm font-medium transition-colors flex items-center gap-1 ${step === 1 ? 'opacity-0 cursor-default' : 'text-gray-400 hover:text-white'}`}
              >
                <ArrowLeft size={16} />
                Back
              </button>
              <button
                onClick={handleNext}
                className="bg-primary text-white px-8 py-3 rounded-xl font-medium shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:bg-primary-hover transform active:scale-95 transition-all flex items-center gap-2"
              >
                {step === 3 ? 'Go to Dashboard' : 'Suivant'}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      </main>

      <footer className="w-full py-6 text-center z-10">
        <p className="text-gray-500 text-xs">
          © 2026 Sankora Inc. All rights reserved. <Link to="#" className="underline hover:text-primary">Privacy Policy</Link>
        </p>
      </footer>
    </div>
  );
};

export default Signup;
