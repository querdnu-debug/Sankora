import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Mail, User, Phone, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Signup = () => {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="bg-background-dark text-gray-200 min-h-screen flex flex-col font-sans relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] opacity-40"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] opacity-30"></div>
      </div>

      <nav className="w-full py-6 px-8 flex justify-between items-center fixed top-0 left-0 z-50">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white">
            <BookOpen size={18} />
          </div>
          <span className="font-lexend font-bold text-2xl tracking-tight text-white">Sankora</span>
        </Link>
      </nav>

      <main className="flex-grow flex items-center justify-center relative px-4 py-20 z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative w-full max-w-[500px] bg-surface-dark border border-gray-800 rounded-2xl shadow-2xl overflow-hidden p-8 sm:p-12"
        >
          <div className="text-center mb-8">
            <h1 className="font-lexend text-3xl font-bold text-white mb-2">Create Account</h1>
            <p className="text-gray-400 text-sm">Join the next generation of academic excellence.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500" htmlFor="firstName">First Name</label>
                <div className="relative">
                  <input type="text" id="firstName" placeholder="Elena" className="w-full px-4 py-3 bg-black/30 border border-gray-700 rounded-lg focus:outline-none focus:border-primary text-white text-sm" required />
                  <User className="absolute right-3 top-3.5 text-gray-600 w-4 h-4" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500" htmlFor="lastName">Last Name</label>
                <div className="relative">
                  <input type="text" id="lastName" placeholder="Rodriguez" className="w-full px-4 py-3 bg-black/30 border border-gray-700 rounded-lg focus:outline-none focus:border-primary text-white text-sm" required />
                  <User className="absolute right-3 top-3.5 text-gray-600 w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500" htmlFor="email">Email</label>
              <div className="relative">
                <input type="email" id="email" placeholder="scholar@university.edu" className="w-full px-4 py-3 bg-black/30 border border-gray-700 rounded-lg focus:outline-none focus:border-primary text-white text-sm" required />
                <Mail className="absolute right-3 top-3.5 text-gray-600 w-4 h-4" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500" htmlFor="password">Password</label>
              <input type="password" id="password" placeholder="••••••••" className="w-full px-4 py-3 bg-black/30 border border-gray-700 rounded-lg focus:outline-none focus:border-primary text-white text-sm" required />
            </div>

            <div className="flex items-center gap-2 py-2">
              <input type="checkbox" id="terms" className="w-4 h-4 rounded border-gray-700 bg-gray-800 text-primary" required />
              <label htmlFor="terms" className="text-xs text-gray-500">I agree to the Terms of Service and Privacy Policy</label>
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary-hover text-white font-medium py-3.5 px-4 rounded-lg shadow-lg flex items-center justify-center gap-2 group transition-all"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-500">
            <p>Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Log in</Link></p>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Signup;
