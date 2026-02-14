import React from 'react';
import { motion } from 'framer-motion';
import {
    ArrowRight, PlayCircle, Sparkles, CheckCircle2,
    Globe, School, Languages, Brain, BookOpen,
    Edit3, ShieldCheck, Megaphone, FileUp, Wand2,
    Quote, ArrowUp, Layout, Search, Zap, Star,
    History, LineChart, MessageSquare, PenTool
} from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="bg-background-dark text-white min-h-screen font-lexend">
            {/* Navigation */}
            <nav className="fixed w-full z-50 top-0 start-0 border-b border-gray-800 bg-background-dark/80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
                    <Link to="/" className="flex items-center space-x-3">
                        <span className="self-center text-2xl font-bold whitespace-nowrap tracking-tight text-white">Sankora</span>
                    </Link>
                    <div className="flex md:order-2 space-x-3">
                        <Link to="/login" className="text-white hover:text-primary font-medium rounded-lg text-sm px-4 py-2 transition-colors">Se connecter</Link>
                        <Link to="/signup" className="text-white bg-primary hover:bg-primary-hover font-medium rounded-full text-sm px-6 py-2.5 transition-all shadow-lg shadow-primary/30">Commencer</Link>
                    </div>
                    <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1">
                        <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium md:space-x-8 md:flex-row md:mt-0">
                            <li><a href="#features" className="block py-2 px-3 text-white hover:text-primary transition-colors">Caractéristiques</a></li>
                            <li><Link to="/pricing" className="block py-2 px-3 text-white hover:text-primary transition-colors">Tarification</Link></li>
                            <li><Link to="/resources" className="block py-2 px-3 text-white hover:text-primary transition-colors">Ressources</Link></li>
                            <li><Link to="/groups" className="block py-2 px-3 text-white hover:text-primary transition-colors">Communauté</Link></li>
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
                            <span className="text-[10px] font-bold text-gray-300 tracking-[0.2em] uppercase">Mise à jour v2.0</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight leading-tight">
                            Votre Thèse, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">Perfectionnée par l'IA.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed font-light">
                            Sankora accélère votre recherche académique. De l'hypothèse à la soutenance, utilisez l'IA avancée pour structurer, rédiger et affiner votre mémoire ou thèse.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mb-16 px-4">
                            <Link to="/signup" className="px-10 py-4 bg-primary text-white font-bold rounded-full hover:bg-primary-hover transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(238,101,43,0.4)] flex items-center justify-center gap-2">
                                Lancer ma recherche
                                <ArrowRight size={18} />
                            </Link>
                            <button className="px-10 py-4 bg-transparent border border-gray-600 text-white font-bold rounded-full hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
                                <PlayCircle size={18} />
                                Voir la démo
                            </button>
                        </div>

                        {/* AI Preview Card */}
                        <div className="w-full max-w-4xl mx-auto relative group px-4">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-orange-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                            <div className="relative bg-[#1c120e] border border-white/5 rounded-3xl p-6 md:p-10 shadow-2xl backdrop-blur-xl overflow-hidden">
                                <div className="flex flex-col space-y-6 text-left relative z-10">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex-shrink-0 flex items-center justify-center text-xs text-gray-500 font-bold border border-white/5">VOUS</div>
                                        <div className="bg-white/5 rounded-2xl rounded-tl-none px-6 py-4 text-gray-300 max-w-2xl text-sm md:text-base border border-white/5">
                                            Aidez-moi à structurer une revue de littérature sur l'impact de la microfinance en Afrique subsaharienne.
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-orange-600 flex-shrink-0 flex items-center justify-center shadow-lg shadow-primary/20">
                                            <Sparkles size={20} className="text-white" />
                                        </div>
                                        <div className="bg-white/10 rounded-2xl rounded-tl-none px-6 py-4 text-gray-200 max-w-2xl text-sm md:text-base shadow-xl border border-white/10">
                                            <p className="mb-3"><span className="text-primary font-bold">Sankora AI :</span> Bien sûr. Voici une structure proposée pour votre revue de la littérature :</p>
                                            <ul className="space-y-2 text-gray-400">
                                                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div><span><strong className="text-gray-200">Contexte historique :</strong> Évolution des modèles de microfinance en Afrique de l'Ouest.</span></li>
                                                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div><span><strong className="text-gray-200">Impact économique :</strong> Analyse quantitative du revenu des ménages après l'intervention.</span></li>
                                                <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div><span><strong className="text-gray-200">Dynamique sociale :</strong> Indicateurs d'autonomisation des femmes et de cohésion communautaire.</span></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="mt-6 relative">
                                        <input className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-gray-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all pr-14" placeholder="Demandez un suivi..." type="text" />
                                        <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20 flex items-center justify-center">
                                            <ArrowUp size={20} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section id="features" className="py-32 bg-background-dark/50">
                <div className="max-w-7xl mx-auto px-6 sm:px-8">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Les défis de la recherche, résolus.</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">Que vous étudiiez des dynamiques locales ou des phénomènes mondiaux, Sankora adapte sa base de connaissances.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="group relative overflow-hidden rounded-[2.5rem] bg-[#1c120e] p-12 border border-white/5 transition-all shadow-2xl"
                        >
                            <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12 transition-all group-hover:opacity-10 group-hover:rotate-0">
                                <School size={200} className="text-primary" />
                            </div>
                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary shadow-inner">
                                    <School size={28} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Rigueur Académique</h3>
                                <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                                    Maintenez les normes les plus élevées de citation et de méthodologie. Notre IA est formée sur des articles révisés par des pairs, garantissant un référencement sans hallucination.
                                </p>
                                <a className="inline-flex items-center text-primary font-bold hover:gap-3 transition-all" href="#">
                                    Explorer les outils <ArrowRight size={20} className="ml-2" />
                                </a>
                            </div>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="group relative overflow-hidden rounded-[2.5rem] bg-[#1c120e] p-12 border border-white/5 transition-all shadow-2xl"
                        >
                            <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 -rotate-12 transition-all group-hover:opacity-10 group-hover:rotate-0">
                                <Globe size={200} className="text-orange-300" />
                            </div>
                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-orange-300/10 rounded-2xl flex items-center justify-center mb-8 text-orange-300 shadow-inner">
                                    <Globe size={28} />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Analyse Contextualisée</h3>
                                <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                                    Modules spécialisés pour les études régionales, incluant un support approfondi pour les contextes économiques africains, européens et globaux.
                                </p>
                                <a className="inline-flex items-center text-orange-300 font-bold hover:gap-3 transition-all" href="#">
                                    Voir les sources de données <ArrowRight size={20} className="ml-2" />
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Workflow Timeline */}
            <section className="py-32 bg-[#0D0D0D] border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6 sm:px-8">
                    <div className="mb-24 text-center">
                        <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Le Workflow Sankora</span>
                        <h2 className="text-4xl md:text-6xl font-bold mt-2">De la première pensée à la soutenance finale</h2>
                    </div>
                    <div className="relative">
                        <div className="hidden lg:block absolute top-[45%] left-0 w-full h-px bg-white/5"></div>
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 relative z-10">
                            {[
                                { icon: <Brain />, title: "1. Idéation", desc: "Sélection du sujet et analyse des lacunes de recherche." },
                                { icon: <BookOpen />, title: "2. Littérature", desc: "Résumés automatisés et matrice de synthèse." },
                                { icon: <PenTool />, title: "3. Rédaction", desc: "Structuration des chapitres et aide à l'écriture." },
                                { icon: <CheckCircle2 />, title: "4. Révision", desc: "Vérification du plagiat et de la logique argumentative." },
                                { icon: <Sparkles />, title: "5. Soutenance", desc: "Préparation à la Viva et générateur de présentations." }
                            ].map((step, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ scale: 1.05 }}
                                    className="group text-center"
                                >
                                    <div className="w-20 h-20 mx-auto bg-white/5 border border-white/10 group-hover:border-primary group-hover:bg-primary/5 rounded-3xl flex items-center justify-center mb-6 transition-all duration-300 shadow-xl group-hover:shadow-primary/20">
                                        <span className="text-gray-400 group-hover:text-primary transition-colors">
                                            {React.cloneElement(step.icon, { size: 32 })}
                                        </span>
                                    </div>
                                    <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                                    <p className="text-sm text-gray-500 leading-relaxed font-medium">{step.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Highlight: Knowledge Extraction */}
            <section className="py-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 sm:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-20">
                        <div className="lg:w-1/2 relative group">
                            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-white/10">
                                <img
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxIwcM8AlSnimA-Rd-oQrsntU7q-KwmwW1Uy20FpkSxUH99eq2yN_ibysibywGS4JYGIstmpHitb-0bNUrXXrGmbdTtREjCb5OBYPd70RtlfVn2VEbkvLUNTUj3g_9QEpGqGbKD_p7zzMXP4OqvLqD2pEPCwTKDH4ayX3N9b4YMGVpE5Q5VfcB-uDqXX4jKpo_UPGhl78VwkIzQ02KdM1rTs3qMqgRwfAt3RtSxwqIzoWCapr-YY9j8Fs1LdAJfBMtPOW6eqHcWMc"
                                    alt="Research Interface"
                                    className="w-full h-auto object-cover opacity-90 transition-transform duration-1000 group-hover:scale-105"
                                />
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-8">
                                    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-2xl border border-white/10 w-full shadow-2xl">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
                                            <span className="text-white text-sm font-bold uppercase tracking-widest">Analyse de 150+ PDFs...</span>
                                        </div>
                                        <div className="w-full bg-white/5 rounded-full h-2 mb-2">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: '75%' }}
                                                className="bg-primary h-2 rounded-full shadow-[0_0_15px_rgba(238,101,43,0.5)]"
                                            ></motion.div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-1/2">
                            <div className="inline-flex p-3 bg-primary/10 rounded-2xl mb-8 text-primary shadow-inner">
                                <FileUp size={32} />
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">Extraction de Connaissances Instantanée</h2>
                            <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                                Téléchargez votre bibliographie complète. Sankora ne se contente pas de lire ; il comprend le contexte. Posez des questions sur 50 articles simultanément et obtenez des réponses avec des citations de pages directes.
                            </p>
                            <ul className="space-y-6 mb-12">
                                {[
                                    "Recherche sémantique à travers plusieurs documents",
                                    "Matrices de littérature générées automatiquement",
                                    "Détection de conflits entre auteurs"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-4 text-gray-300 font-medium">
                                        <CheckCircle2 size={24} className="text-primary shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <button className="text-white font-bold border-b-4 border-primary hover:text-primary transition-all pb-2 text-lg">
                                Voir comment ça fonctionne
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonial Section */}
            <section className="py-32 bg-primary/5 relative">
                <div className="absolute top-0 right-0 p-32 opacity-5 pointer-events-none">
                    <Quote size={200} className="text-primary" />
                </div>
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <Quote size={64} className="text-primary mx-auto mb-10 opacity-50" />
                    <blockquote className="text-3xl md:text-4xl font-bold text-white mb-12 leading-snug italic">
                        "Sankora a réduit de moitié mon temps de revue de littérature. La capacité de visualiser les connexions entre les articles m'a donné des perspectives que j'aurais manquées manuellement."
                    </blockquote>
                    <div className="flex items-center justify-center gap-6">
                        <img
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCn-d35awkuCz8E-20BqfvH79mT8cYbU4z_kXXSOP-AzMWdEIKiwG54Ka3WP_OHJVV8CdjIa-qAAX5aSZxfqfNH877PU2QNsB0vvbFeDtK7Xsvv5gLqFo2JGktGnNXDQ__7eLaVKjmny5ZDP0MbC2jZUwEOHXhWfofvuFdUzPirL5gJFlu4FFSFHY9K0DZPyBqi_GQjspJ9DD2bDS7vXQxRZN-oOqDVJt8Uvuj8Fuk0Kif7pz6m8-KPDFy4m2hzwxM4Bj5JD_7vSnQ"
                            alt="Amina Diop"
                            className="w-16 h-16 rounded-3xl object-cover ring-4 ring-primary/20 shadow-2xl"
                        />
                        <div className="text-left">
                            <div className="font-bold text-white text-xl">Dr. Amina Diop</div>
                            <div className="text-sm text-gray-500 font-bold uppercase tracking-widest">Candidate PhD, Université de Cape Town</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
                <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">Prêt à soutenir avec confiance ?</h2>
                    <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed">Rejoignez plus de 10 000 chercheurs qui utilisent Sankora pour élever leur travail académique.</p>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <Link to="/signup" className="px-12 py-5 bg-primary text-white font-bold rounded-full hover:bg-primary-hover transition-all shadow-2xl shadow-primary/40 text-xl transform hover:scale-105 active:scale-95">
                            Commencer maintenant
                        </Link>
                        <Link to="/pricing" className="px-12 py-5 bg-white text-gray-900 font-bold rounded-full hover:bg-gray-100 transition-all text-xl transform hover:scale-105 active:scale-95 shadow-xl">
                            Voir les tarifs
                        </Link>
                    </div>
                    <p className="mt-8 text-sm text-gray-600 font-bold uppercase tracking-widest">Aucune carte de crédit requise • Essai de 7 jours</p>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black text-gray-400 py-24 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
                        <div className="col-span-1">
                            <span className="text-3xl font-bold text-white mb-8 block">Sankora</span>
                            <p className="text-sm leading-relaxed text-gray-500 font-medium">Donner aux chercheurs les moyens de développer une IA éthique et performante.</p>
                        </div>
                        <div>
                            <h5 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[10px]">Produit</h5>
                            <ul className="space-y-4 text-sm font-medium">
                                <li><a href="#features" className="hover:text-primary transition-colors">Caractéristiques</a></li>
                                <li><Link to="/pricing" className="hover:text-primary transition-colors">Tarification</Link></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Intégrations</a></li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[10px]">Ressources</h5>
                            <ul className="space-y-4 text-sm font-medium">
                                <li><Link to="/resources" className="hover:text-primary transition-colors">Documentation</Link></li>
                                <li><Link to="/resources" className="hover:text-primary transition-colors">Académie</Link></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Communauté</a></li>
                            </ul>
                        </div>
                        <div>
                            <h5 className="text-white font-bold mb-8 uppercase tracking-[0.2em] text-[10px]">Entreprise</h5>
                            <ul className="space-y-4 text-sm font-medium">
                                <li><a href="#" className="hover:text-primary transition-colors">À propos</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-widest text-gray-600">
                        <p>© 2026 Sankora AI. Tous droits réservés.</p>
                        <div className="flex space-x-10 mt-6 md:mt-0">
                            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
                            <a href="#" className="hover:text-white transition-colors">Conditions</a>
                            <a href="#" className="hover:text-white transition-colors">Cookies</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
