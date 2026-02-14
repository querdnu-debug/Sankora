import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MinusCircle, Check, Globe, School, Beaker, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const Pricing = () => {
  return (
    <div className="bg-background-dark text-white min-h-screen flex flex-col font-sans selection:bg-primary selection:text-white">
      {/* Navigation */}
      <nav className="w-full py-6 px-8 flex justify-between items-center max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-orange-300 flex items-center justify-center text-white font-bold font-lexend text-xl shadow-[0_0_15px_rgba(211,105,29,0.4)]">S</div>
          <span className="text-2xl font-bold font-lexend tracking-tight text-white">Sankora</span>
        </Link>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          <a className="hover:text-primary transition-colors" href="#features">Features</a>
          <a className="hover:text-primary transition-colors" href="#testimonials">Testimonials</a>
          <Link className="text-white" to="/pricing">Pricing</Link>
          <a className="hover:text-primary transition-colors" href="#blog">Blog</a>
        </div>
        <div className="flex gap-4">
          <Link to="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors py-2">Login</Link>
          <Link to="/signup" className="bg-white text-background-dark px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors shadow-lg">Get Started</Link>
        </div>
      </nav>

      <main className="flex-grow flex flex-col items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold tracking-wider uppercase mb-4">Pricing Plans</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-lexend font-bold text-white leading-tight">
            Invest in your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">academic success</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mt-6 font-light">
            Accelerate your research, draft your thesis faster, and unlock deeper insights with Sankora's AI-powered academic assistant.
          </p>
          <div className="flex items-center justify-center mt-10 gap-4">
            <span className="text-sm text-gray-400 font-medium">Monthly</span>
            <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-800">
              <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-primary transition"></span>
            </div>
            <span className="text-sm text-white font-medium">Yearly <span className="text-xs text-primary ml-1 font-normal">-20%</span></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto w-full px-4">
          {/* Starter Plan */}
          <PlanCard
            title="Starter"
            price="$0"
            description="Perfect for initial research and outlining your ideas."
            features={[
              { text: "5 AI queries per day", included: true },
              { text: "Basic citation generator", included: true },
              { text: "Access to public libraries", included: true },
              { text: "Document analysis", included: false }
            ]}
            buttonText="Get Started Free"
            buttonStyle="border-2 border-gray-800 text-white hover:bg-gray-800"
          />

          {/* Scholar Plan */}
          <PlanCard
            title="Scholar"
            price="$19"
            description="For dedicated students needing deeper analysis."
            features={[
              { text: "Unlimited AI queries", included: true },
              { text: "Advanced citation formats", included: true },
              { text: "Upload 10 PDF/Docs per month", included: true },
              { text: "Summarization tools", included: true }
            ]}
            buttonText="Choisir ce plan"
            buttonStyle="bg-gray-800 text-white hover:bg-opacity-90 shadow-md"
          />

          {/* Researcher Plan */}
          <div className="relative group bg-[#F4EBD9] text-background-dark rounded-2xl p-8 flex flex-col transform md:-translate-y-4 md:scale-105 shadow-[0_0_40px_rgba(211,105,29,0.15)] border-2 border-primary z-10 transition-all duration-300">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase shadow-lg">
              Most Popular
            </div>
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900 font-lexend">Researcher</h3>
              <p className="text-sm text-gray-600 mt-2 min-h-[40px]">Full power for thesis defense and publication.</p>
            </div>
            <div className="mb-8 flex items-baseline gap-1">
              <span className="text-5xl font-bold text-primary">$49</span>
              <span className="text-gray-500 text-sm">/month</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start gap-3">
                <div className="p-0.5 rounded-full bg-primary/10">
                  <Check size={18} className="text-primary font-bold" />
                </div>
                <span className="text-sm font-semibold text-gray-800">Everything in Scholar</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="p-0.5 rounded-full bg-primary/10">
                  <Check size={18} className="text-primary font-bold" />
                </div>
                <span className="text-sm text-gray-700">Unlimited PDF/Doc uploads</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="p-0.5 rounded-full bg-primary/10">
                  <Check size={18} className="text-primary font-bold" />
                </div>
                <span className="text-sm text-gray-700">Deep Semantic Analysis</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="p-0.5 rounded-full bg-primary/10">
                  <Check size={18} className="text-primary font-bold" />
                </div>
                <span className="text-sm text-gray-700">Plagiarism Checker Integration</span>
              </li>
            </ul>
            <button className="w-full py-4 px-6 rounded-xl bg-primary text-white font-bold text-lg hover:bg-opacity-90 transition-all duration-200 shadow-[0_4px_14px_rgba(211,105,29,0.4)] transform active:scale-95">
              Choisir ce plan
            </button>
            <div className="mt-4 text-center">
              <span className="text-xs text-gray-500">7-day money-back guarantee</span>
            </div>
          </div>
        </div>

        {/* Trusted By Section */}
        <div className="mt-24 w-full max-w-5xl border-t border-gray-800 pt-12">
          <p className="text-center text-gray-500 text-sm mb-8 uppercase tracking-widest font-semibold">Trusted by researchers at</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 hover:opacity-80 transition-opacity duration-300 grayscale invert">
            <div className="flex items-center gap-2">
              <Globe size={24} />
              <span className="font-lexend font-bold text-xl">Oxford</span>
            </div>
            <div className="flex items-center gap-2">
              <School size={24} />
              <span className="font-lexend font-bold text-xl">Harvard</span>
            </div>
            <div className="flex items-center gap-2">
              <Beaker size={24} />
              <span className="font-lexend font-bold text-xl">MIT</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen size={24} />
              <span className="font-lexend font-bold text-xl">Sorbonne</span>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-900 bg-black py-12 px-4 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">S</div>
            <span className="text-lg font-bold font-lexend text-white">Sankora</span>
          </div>
          <div className="text-gray-500 text-sm">
            © 2026 Sankora AI. All rights reserved.
          </div>
          <div className="flex gap-6">
            {/* Social Icons Placeholder */}
          </div>
        </div>
      </footer>
    </div>
  );
};

const PlanCard = ({ title, price, description, features, buttonText, buttonStyle }) => (
  <div className="relative group bg-[#F4EBD9] text-background-dark rounded-2xl p-8 flex flex-col hover:transform hover:-translate-y-1 transition-all duration-300 shadow-xl">
    <div className="mb-6">
      <h3 className="text-xl font-bold text-gray-900 font-lexend">{title}</h3>
      <p className="text-sm text-gray-600 mt-2 min-h-[40px]">{description}</p>
    </div>
    <div className="mb-8">
      <span className="text-4xl font-bold text-gray-900">{price}</span>
      <span className="text-gray-500 text-sm">/month</span>
    </div>
    <ul className="space-y-4 mb-8 flex-1">
      {features.map((feature, index) => (
        <li key={index} className={`flex items-start gap-3 ${feature.included ? '' : 'opacity-50'}`}>
          {feature.included ? (
            <CheckCircle2 size={20} className="text-primary" />
          ) : (
            <MinusCircle size={20} className="text-gray-400" />
          )}
          <span className={`text-sm ${feature.included ? 'text-gray-700' : 'text-gray-500'}`}>{feature.text}</span>
        </li>
      ))}
    </ul>
    <button className={`w-full py-3 px-6 rounded-xl font-semibold transition-colors duration-200 ${buttonStyle}`}>
      {buttonText}
    </button>
  </div>
);

export default Pricing;
