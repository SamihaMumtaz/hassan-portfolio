import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useNavigate } from 'react-router-dom';

import {
  faReact, faWordpress, faShopify, faHtml5, faCss3Alt, faJsSquare, faBootstrap, faFigma, faPhp, faSass,
} from "@fortawesome/free-brands-svg-icons";

import {
  faShoppingCart, faCode, faPalette, faServer, faMobileAlt, faCogs, faCheckCircle, faExternalLinkAlt, faRocket,
} from "@fortawesome/free-solid-svg-icons";

// Import Data from the separate file
import { projects } from '../data/portfolioData'; 

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
};

const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
};

const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8 } }
};

const techIcons = {
  React: faReact,
  JavaScript: faJsSquare,
  WordPress: faWordpress,
  Shopify: faShopify,
  WooCommerce: faShoppingCart,
  Liquid: faCode,
  Figma: faFigma,
  "Tailwind CSS": faPalette,
  HTML5: faHtml5,
  CSS3: faCss3Alt,
  Bootstrap: faBootstrap,
  "REST APIs": faServer,
  PHP: faPhp,
  "React Native": faMobileAlt,
  SCSS: faSass,
  ACF: faCogs,
};

const Projects = () => {
    const navigate = useNavigate();
    const heroRef = useRef(null);
    const featuredRef = useRef(null);
    const ctaRef = useRef(null);
    
    const heroInView = useInView(heroRef, { once: true, amount: 0.3 });
    const featuredInView = useInView(featuredRef, { once: true, amount: 0.3 });
    const ctaInView = useInView(ctaRef, { once: true, amount: 0.3 });

    const handleNavigation = (path) => {
        navigate(path);
    };

    const featuredProjects = projects.filter(p => p.id === 1 || p.id === 3);

    const projectStats = [
        { number: '20+', label: 'React UI', icon: techIcons['React'] },
        { number: '15+', label: 'WordPress', icon: techIcons['WordPress'] },
        { number: '10+', label: 'Shopify', icon: techIcons['Shopify'] },
        { number: '8+', label: 'WooCommerce', icon: techIcons['WooCommerce'] },
        { number: '100+', label: 'Total Delivered', icon: faCheckCircle },
    ];

    const StatusBadge = ({ status, color }) => (
        <div className={`absolute top-3 right-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold backdrop-blur-sm
            ${color === 'green' ? 'bg-green-500/90 text-white' : 
              color === 'yellow' ? 'bg-yellow-500/90 text-black' : 
              'bg-blue-500/90 text-white'}`}>
            <FontAwesomeIcon icon={faCheckCircle} className="text-[10px]" />
            <span>{status}</span>
        </div>
    );

    return (
        <div className="min-h-screen bg-black text-white">
            <div className="max-w-7xl mx-auto pt-6 sm:pt-10">

                                {/* Hero Section */}
                <section ref={heroRef} className="pt-4 pb-8 sm:pt-6 sm:pb-10 md:pb-12 px-3 sm:px-6 lg:px-8">
                    <div className="text-center">
                        
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={heroInView ? { opacity: 1, y: 0 } : {}}
                            className="inline-block mb-3 sm:mb-5"
                        >
                            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-[#d6b46a]/30">
                                <motion.div
                                    className="w-1.5 h-1.5 rounded-full bg-[#d6b46a]"
                                    animate={{ scale: [1, 1.5, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                                <span className="text-[9px] sm:text-xs font-medium text-[#d6b46a] uppercase tracking-wider">Project Portfolio</span>
                            </div>
                        </motion.div>

                        {/* Heading */}
                        <motion.h1
                            initial="hidden" animate={heroInView ? "visible" : "hidden"} variants={fadeInUp}
                            className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 sm:mb-4"
                        >
                            My <span className="bg-gradient-to-r from-[#d6b46a] via-[#e4c47f] to-[#d6b46a] bg-clip-text text-transparent">Projects</span>
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                            initial="hidden" animate={heroInView ? "visible" : "hidden"} variants={fadeInUp} transition={{ delay: 0.3 }}
                            className="text-[11px] sm:text-sm md:text-base text-gray-400 max-w-3xl mx-auto mb-6 sm:mb-10 px-1 sm:px-2 leading-relaxed"
                        >
                            A comprehensive collection of my work across React.js, WordPress, Shopify, and WooCommerce, showcasing 6+ years of frontend expertise.
                        </motion.p>

                        {/* Stats Grid - Mobile par 2 cards, baki screens par 5 cards */}
                        <motion.div
                            initial="hidden" animate={heroInView ? "visible" : "hidden"} variants={staggerContainer}
                            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-4 max-w-5xl mx-auto px-2"
                        >
                            {projectStats.map((stat, index) => (
                                <motion.div
                                    key={index} variants={cardVariants}
                                    className="bg-white/[0.03] rounded-xl p-3 sm:p-4 border border-white/10 shadow-sm flex flex-col justify-center items-center"
                                >
                                    <div className="text-[#d6b46a] text-base sm:text-xl mb-1 sm:mb-2">
                                        <FontAwesomeIcon icon={stat.icon} />
                                    </div>
                                    <div className="text-lg sm:text-2xl font-bold text-white mb-0.5 sm:mb-1">
                                        {stat.number}
                                    </div>
                                    {/* Text cut nahi hoga, wrap ho jayega agar zaroorat padi toh */}
                                    <div className="text-gray-400 text-[10px] sm:text-xs text-center leading-tight">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Featured Projects */}
                <section ref={featuredRef} className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            initial="hidden" animate={featuredInView ? "visible" : "hidden"} variants={fadeInUp}
                            className="text-center mb-6 sm:mb-10"
                        >
                            <h2 className="text-xl sm:text-3xl md:text-4xl font-bold mb-2">
                                Featured <span className="bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] bg-clip-text text-transparent">Projects</span>
                            </h2>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
                            {featuredProjects.map((project) => (
                                <motion.div
                                    key={project.id} variants={cardVariants} initial="hidden" animate={featuredInView ? "visible" : "hidden"}
                                    className="group bg-white/[0.03] rounded-2xl hover:border-[#d6b46a]/40 border border-white/10 transition-all duration-300 overflow-hidden flex flex-col"
                                >
                                    <div className="relative overflow-hidden h-48 sm:h-64">
                                        <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                                            {project.technologies.slice(0, 3).map((tech, i) => (
                                                <span key={i} className="px-2 py-1 bg-black/50 backdrop-blur-sm rounded-md text-white text-[10px] font-medium border border-white/20">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="p-4 sm:p-6 flex-grow flex flex-col">
                                        <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-[#d6b46a] transition-colors">{project.title}</h3>
                                        <p className="text-gray-400 text-xs sm:text-sm mb-4 leading-relaxed flex-grow">{project.description}</p>

                                        {/* Live Demo Button - Full Width */}
                                        <a href={project.live} target="_blank" rel="noopener noreferrer" 
                                           className="mt-auto w-full flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] hover:from-[#e4c47f] hover:to-[#d6b46a] text-black rounded-xl transition-all duration-300 text-sm sm:text-base font-bold shadow-md hover:shadow-[#d6b46a]/30">
                                            <FontAwesomeIcon icon={faExternalLinkAlt} /> 
                                            <span>View Live Demo</span>
                                        </a>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                                {/* All Projects */}
                <section className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5">
                    <div className="text-center mb-6 sm:mb-10">
                        <h2 className="text-xl sm:text-3xl md:text-4xl font-bold mb-2">
                            Project <span className="bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] bg-clip-text text-transparent">Showcase</span>
                        </h2>
                        <p className="text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto px-2">
                            Browse through all my projects categorized by technology and complexity.
                        </p>
                    </div>

                    {/* 'lg:grid-cols-3' ensures 3 columns on screens 1024px and wider */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-start">
                        {projects.map((project) => (
                            <motion.div
                                key={project.id} 
                                whileHover={{ y: -6 }}
                                // Added flex flex-col h-full to ensure buttons align at bottom
                                className="bg-white/[0.03] rounded-xl hover:border-[#d6b46a]/40 border border-white/10 transition-all duration-300 overflow-hidden flex flex-col h-full"
                            >
                                <div className="relative group overflow-hidden h-40 sm:h-48 w-full shrink-0">
                                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <StatusBadge status={project.status} color={project.statusColor} />
                                </div>

                                <div className="p-4 sm:p-5 flex flex-col flex-grow">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className={`w-7 h-7 rounded-md bg-gradient-to-r ${project.gradient} flex items-center justify-center text-black shrink-0`}>
                                            <FontAwesomeIcon icon={project.icon} className="text-xs" />
                                        </div>
                                        <h3 className="text-sm sm:text-base font-bold text-white leading-tight">{project.title}</h3>
                                    </div>

                                    <p className="text-gray-400 text-[11px] sm:text-xs mb-3 flex-grow leading-relaxed">{project.description}</p>

                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {project.technologies.map((tech, i) => (
                                            <span key={i} className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-gray-300">
                                                {techIcons[tech] && <FontAwesomeIcon icon={techIcons[tech]} />}
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Live Demo Button - Always at bottom */}
                                    <a href={project.live} target="_blank" rel="noopener noreferrer" 
                                       className="mt-auto w-full flex items-center justify-center gap-2 px-2 py-2 bg-[#d6b46a] hover:bg-[#e4c47f] text-black rounded-lg transition-colors text-xs sm:text-sm font-bold shrink-0">
                                        <FontAwesomeIcon icon={faExternalLinkAlt} /> <span>Live Demo</span>
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* CTA Section */}
                <motion.section
                    ref={ctaRef} initial="hidden" animate={ctaInView ? "visible" : "hidden"} variants={sectionVariants}
                    className="py-10 sm:py-16 px-4 sm:px-6"
                >
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.div
                            className="bg-gradient-to-r from-[#d6b46a] to-[#b8944a] rounded-2xl p-5 sm:p-8 md:p-12 overflow-hidden relative"
                            initial={{ scale: 0.9 }} animate={ctaInView ? { scale: 1 } : { scale: 0.9 }}
                        >
                            <div className="relative z-10">
                                <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-black mb-2 sm:mb-4 flex items-center justify-center gap-2 sm:gap-3">
                                    <FontAwesomeIcon icon={faRocket} />
                                    Inspired by My Work?
                                </h2>
                                <p className="text-black/80 text-xs sm:text-sm md:text-base mb-6 sm:mb-8 max-w-2xl mx-auto font-medium">
                                    Let's collaborate on your next project! Whether it's a React app, WordPress site, or Shopify store, I'm ready to bring your ideas to life.
                                </p>

                                <div className="flex flex-row gap-2 sm:gap-4 justify-center items-center px-1">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                                        onClick={() => handleNavigation('/contact')}
                                        className="flex-1 sm:flex-none inline-flex items-center justify-center px-2 py-2.5 sm:px-8 sm:py-3 rounded-lg font-semibold bg-black text-[#d6b46a] hover:bg-gray-900 transition-all duration-300 text-[11px] sm:text-base cursor-pointer whitespace-nowrap"
                                    >
                                        <span>Start a Project</span>
                                    </motion.button>
                                    
                                    <motion.button
                                        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                                        onClick={() => window.open('https://github.com/HassanDurrani', '_blank')}
                                        className="flex-1 sm:flex-none inline-flex items-center justify-center px-2 py-2.5 sm:px-8 sm:py-3 rounded-lg font-semibold bg-transparent text-black border-2 border-black hover:bg-black/10 transition-all duration-300 text-[11px] sm:text-base cursor-pointer whitespace-nowrap"
                                    >
                                        <span>View on GitHub</span>
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.section>

            </div>
        </div>
    );
};

export default Projects;