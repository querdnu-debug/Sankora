import React from 'react';
import { motion } from 'framer-motion';
import { ArrowForward, PlayCircle, AutoAwesome, CheckCircle, Public, School, Language, Psychology, LibraryBooks, EditNote, FactCheck, Campaign, UploadFile, AutoFixHigh, FormatQuote } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="bg-background-dark text-white min-h-screen">
            {/* Navigation */}
            <nav className="fixed w-full z-50 top-0 start-0 border-b border-gray-800 bg-background-dark/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between p-4">
                    <Link to="/" className="flex items-center space-x-3">
                        <span className="self-center text-2xl font-semibold whitespace-nowrap font-lexend tracking-tight text-white">Sankora</span>
                    </Link>
                    <div className="flex md:order-2 space-x-3">
                        <Link to="/login" className="text-white hover:text-primary font-medium rounded-lg text-sm px-4 py-2 transition-colors">Log in</Link>
                        <Link to="/signup" className="text-white bg-primary hover:bg-opacity-90 font-medium rounded-full text-sm px-6 py-2.5 transition-all shadow-lg shadow-primary/30">Get Started</Link>
                    </div>
                    <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1">
                        <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0">
                            <li><a href="#features" className="block py-2 px-3 text-white hover:text-primary transition-colors">Features</a></li>
                            <li><Link to="/pricing" className="block py-2 px-3 text-white hover:text-primary transition-colors">Pricing</Link></li>
                            <li><Link to="/resources" className="block py-2 px-3 text-white hover:text-primary transition-colors">Resources</Link></li>
                            <li><a href="#community" className="block py-2 px-3 text-white hover:text-primary transition-colors">Community</a></li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none"></div>
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[128px] pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-center text-center"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-700 bg-gray-800/50 backdrop-blur-sm mb-8">
                            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                            <span className="text-xs font-medium text-gray-300 tracking-wide uppercase">Introducing Version 1.0</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-lexend font-semibold mb-6 tracking-tight leading-tight">
                            Your Thesis, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Perfected by AI.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed font-light">
                            Sankora accelerates your academic research. From hypothesis to defense, leverage advanced AI to structure, write, and refine your master's or doctoral thesis.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mb-16">
                            <Link to="/signup" className="px-8 py-4 bg-primary text-white font-medium rounded-full hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(211,105,29,0.4)] flex items-center justify-center gap-2">
                                Start Researching
                            </Link>
                            <button className="px-8 py-4 bg-transparent border border-gray-600 text-white font-medium rounded-full hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
                                Watch Demo
                            </button>
                        </div>

                        {/* AI Preview Card */}
                        <div className="w-full max-w-4xl mx-auto relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                            <div className="relative bg-surface-dark border border-gray-800 rounded-2xl p-4 md:p-8 shadow-2xl backdrop-blur-xl">
                                <div className="flex flex-col space-y-4 text-left">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-gray-700 flex-shrink-0 flex items-center justify-center text-xs text-gray-400">You</div>
                                        <div className="bg-gray-800/50 rounded-2xl rounded-tl-none px-6 py-4 text-gray-300 max-w-2xl text-sm border border-gray-700/50">
                                            Help me structure a literature review on the impact of micro-finance in Sub-Saharan Africa.
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-orange-600 flex-shrink-0 flex items-center justify-center">
                                        </div>
                                        <div className="bg-gray-800/80 rounded-2xl rounded-tl-none px-6 py-4 text-gray-200 max-w-2xl text-sm shadow-lg border border-gray-700/50">
                                            <p className="mb-3"><span className="text-primary font-medium">Sankora AI:</span> Certainly. Here is a proposed structure for your literature review:</p>
                                            <ul className="list-disc list-inside space-y-2 text-gray-400">
                                                <li><strong className="text-gray-200">Historical Context:</strong> Evolution of micro-finance models in West Africa.</li>
                                                <li><strong className="text-gray-200">Economic Impact:</strong> Quantitative analysis of household income post-intervention.</li>
                                                <li><strong className="text-gray-200">Social Dynamics:</strong> Gender empowerment and community cohesion metrics.</li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="mt-4 relative">
                                        <input className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-gray-300 focus:outline-none focus:border-primary transition-all" placeholder="Ask follow-up..." type="text" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black text-gray-400 py-12 border-t border-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        <div className="col-span-1 md:col-span-1">
                            <span className="text-2xl font-lexend font-bold text-white mb-4 block">Sankora</span>
                            <p className="text-sm leading-relaxed">Empowering the next generation of researchers with ethical AI.</p>
                        </div>
                        <div>
                            <h5 className="text-white font-semibold mb-4">Product</h5>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                                <li><Link to="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="text-white font-semibold mb-4">Resources</h5>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/resources" className="hover:text-primary transition-colors">Documentation</Link></li>
                                <li><Link to="/resources" className="hover:text-primary transition-colors">Community</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="text-white font-semibold mb-4">Company</h5>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
                        <p>© 2026 Sankora AI. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
