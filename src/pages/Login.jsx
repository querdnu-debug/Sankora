import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Mail, Eye, ArrowRight, School } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="bg-background-dark text-gray-200 min-h-screen flex flex-col font-sans relative overflow-hidden">
      {/* Background elements */}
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full max-w-[440px] bg-surface-dark border border-gray-800 rounded-2xl shadow-2xl overflow-hidden p-8 sm:p-12 transition-all duration-300"
        >
          <div className="text-center mb-10">
            <h1 className="font-lexend text-3xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-gray-400 text-sm leading-relaxed">
              Continue your academic research journey with Sankora AI.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 ml-1" htmlFor="email">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  placeholder="scholar@university.edu"
                  className="w-full px-4 py-3 bg-black/30 border border-gray-700 rounded-lg focus:outline-none focus:border-primary transition-all placeholder-gray-600 text-white"
                  required
                />
                <Mail className="absolute right-3 top-3.5 text-gray-500 w-5 h-5 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500" htmlFor="password">Password</label>
                <a href="#" className="text-xs text-primary hover:underline font-medium">Forgot password?</a>
              </div>
              <div className="relative">
                <input
                  type="password"
                  id="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-black/30 border border-gray-700 rounded-lg focus:outline-none focus:border-primary transition-all placeholder-gray-600 text-white"
                  required
                />
                <Eye className="absolute right-3 top-3.5 text-gray-500 w-5 h-5 cursor-pointer hover:text-gray-300 transition-colors" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary-hover text-white font-medium py-3.5 px-4 rounded-lg shadow-lg transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group"
            >
              <span>Connexion</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 mb-6 text-center text-sm text-gray-500">
            <p>New to Sankora? <Link to="/signup" className="text-primary font-medium hover:underline">Create an account</Link></p>
          </div>
        </motion.div>
      </main>

      <footer className="w-full py-6 text-center text-xs text-gray-600">
        <p>© 2026 Sankora Academic AI. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Login;
