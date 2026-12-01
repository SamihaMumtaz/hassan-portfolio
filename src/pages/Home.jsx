import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import {
  faFileCode, faPalette, faCode, faServer, faDatabase, faEnvelope, faUser,
  faTools, faCogs, faLayerGroup, faMobileAlt, faShoppingCart, faBriefcase
} from '@fortawesome/free-solid-svg-icons';

import {
  faHtml5, faCss3Alt, faJsSquare, faReact, faNodeJs, faBootstrap, faGitAlt, faGithub, faNpm, faFigma, faWordpress, faShopify
} from '@fortawesome/free-brands-svg-icons';

const Home = () => {
  const [currentRole, setCurrentRole] = useState(0);

  const roles = [
    'Full Stack Developer',
    'React.js Developer',
    'React Native Developer',
    'WordPress & Shopify Expert',
  ];

  const [heroRef, heroInView] = useInView({ threshold: 0.1 });
  const [techRef, techInView] = useInView({ threshold: 0.1 });
  const [portfolioRef, portfolioInView] = useInView({ threshold: 0.1 });
  const [ctaRef, ctaInView] = useInView({ threshold: 0.1 });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: 'backOut' } },
    hover: { y: -6, scale: 1.02, boxShadow: '0 20px 40px rgba(214,180,106,0.15)', borderColor: 'rgba(214,180,106,0.5)', transition: { duration: 0.3 } },
    tap: { scale: 0.98 }
  };

  const gradientText = {
    hidden: { backgroundSize: '200% 200%', backgroundPosition: '0% 50%' },
    visible: {
      backgroundSize: ['200% 200%', '200% 200%', '200% 200%'],
      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
      transition: { duration: 4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }
    }
  };

  const roleVariants = {
    enter: { opacity: 0, y: 30, rotateX: 90 },
    center: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6, ease: 'easeOut' } },
    exit: { opacity: 0, y: -30, rotateX: -90, transition: { duration: 0.4, ease: 'easeIn' } }
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const technologies = [
    { name: 'HTML5', icon: faHtml5, color: 'border-orange-400/30 bg-orange-400/5 text-orange-400' },
    { name: 'CSS3', icon: faCss3Alt, color: 'border-blue-400/30 bg-blue-400/5 text-blue-400' },
    { name: 'SCSS', icon: faPalette, color: 'border-pink-400/30 bg-pink-400/5 text-pink-400' },
    { name: 'JavaScript', icon: faJsSquare, color: 'border-yellow-400/30 bg-yellow-400/5 text-yellow-400' },
    { name: 'jQuery', icon: faCode, color: 'border-sky-400/30 bg-sky-400/5 text-sky-400' },
    { name: 'Bootstrap', icon: faBootstrap, color: 'border-purple-400/30 bg-purple-400/5 text-purple-400' },
    { name: 'React.js', icon: faReact, color: 'border-cyan-400/30 bg-cyan-400/5 text-cyan-400' },
    { name: 'React Native', icon: faMobileAlt, color: 'border-teal-400/30 bg-teal-400/5 text-teal-400' },
    { name: 'Node.js', icon: faNodeJs, color: 'border-green-400/30 bg-green-400/5 text-green-400' },
    { name: 'REST APIs', icon: faServer, color: 'border-indigo-400/30 bg-indigo-400/5 text-indigo-400' },
    { name: 'WordPress', icon: faWordpress, color: 'border-blue-500/30 bg-blue-500/5 text-blue-500' },
    { name: 'Elementor', icon: faLayerGroup, color: 'border-rose-400/30 bg-rose-400/5 text-rose-400' },
    { name: 'WooCommerce', icon: faShoppingCart, color: 'border-purple-500/30 bg-purple-500/5 text-purple-500' },
    { name: 'Shopify', icon: faShopify, color: 'border-green-500/30 bg-green-500/5 text-green-500' },
    { name: 'Shopify Liquid', icon: faCode, color: 'border-emerald-400/30 bg-emerald-400/5 text-emerald-400' },
    { name: 'MySQL', icon: faDatabase, color: 'border-cyan-500/30 bg-cyan-500/5 text-cyan-500' },
    { name: 'Git', icon: faGitAlt, color: 'border-orange-500/30 bg-orange-500/5 text-orange-500' },
    { name: 'GitHub', icon: faGithub, color: 'border-gray-400/30 bg-gray-400/5 text-gray-300' },
    { name: 'npm', icon: faNpm, color: 'border-red-400/30 bg-red-400/5 text-red-400' },
    { name: 'Figma', icon: faFigma, color: 'border-purple-400/30 bg-purple-400/5 text-purple-400' },
  ];

  const portfolioItems = [
    { title: 'Projects Showcase', desc: 'React.js apps, WordPress sites, Shopify stores & WooCommerce builds', link: '/projects', icon: faFileCode, gradient: 'from-[#d6b46a] to-[#b8944a]' },
    { title: 'Technical Expertise', desc: 'Frontend, CMS, eCommerce, mobile & database skills I work with daily', link: '/skills', icon: faCogs, gradient: 'from-[#d6b46a] to-[#8f6f2e]' },
    { title: 'About Me', desc: '6+ years building responsive, scalable, user-friendly interfaces', link: '/about', icon: faUser, gradient: 'from-[#e4c47f] to-[#d6b46a]' }
  ];

  const stats = [
    { number: '6', suffix: '+', label: 'Years Experience', subtext: 'Since 2018', icon: '💼', gradient: 'from-[#d6b46a] to-[#b8944a]', ring: 'ring-[#d6b46a]/20' },
    { number: '100', suffix: '+', label: 'Projects Delivered', subtext: 'Client & in-house', icon: '🚀', gradient: 'from-[#e4c47f] to-[#d6b46a]', ring: 'ring-[#d6b46a]/20' },
    { number: '18', suffix: '+', label: 'Tech Expertise', subtext: 'Frontend & CMS', icon: '⚡', gradient: 'from-[#d6b46a] to-[#8f6f2e]', ring: 'ring-[#d6b46a]/20' },
    { number: '12K', suffix: '+', label: 'Coding Hours', subtext: 'Dedicated growth', icon: '🎯', gradient: 'from-[#c9a558] to-[#d6b46a]', ring: 'ring-[#d6b46a]/20' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-black text-white"
    >
      <div className="relative z-10">
        {/* ===================== HERO ===================== */}
        <section ref={heroRef} className="pt-6 pb-10 px-4 sm:px-6 md:pt-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center">

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-block mb-4 sm:mb-6"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-[#d6b46a]/30">
                  <motion.div
                    className="w-2 h-2 rounded-full bg-[#d6b46a]"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="text-[10px] sm:text-xs font-medium text-[#d6b46a]">
                    Available for freelance & remote work
                  </span>
                </div>
              </motion.div>

              <motion.h1
                initial="hidden"
                animate={heroInView ? 'visible' : 'hidden'}
                variants={fadeInUp}
                className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-3 sm:mb-4"
              >
                Hi, I'm{' '}
                <motion.span
                  className="bg-gradient-to-r from-[#d6b46a] via-[#e4c47f] to-[#d6b46a] bg-clip-text text-transparent"
                  variants={gradientText}
                  initial="hidden"
                  animate={heroInView ? 'visible' : 'hidden'}
                >
                  Hassan Durrani
                </motion.span>
              </motion.h1>

              <div className="h-12 sm:h-16 flex flex-row items-center justify-center gap-1 sm:gap-2 mb-4">
                <div className="text-sm sm:text-lg md:text-xl lg:text-2xl text-gray-400 whitespace-nowrap">
                  A passionate
                </div>
                <div className="relative h-8 sm:h-10 flex items-center justify-center min-w-[140px] sm:min-w-[200px]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentRole}
                      variants={roleVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="font-bold bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] bg-clip-text text-transparent inline-block text-sm sm:text-lg md:text-xl lg:text-2xl px-1"
                    >
                      {roles[currentRole]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <motion.p
                initial="hidden"
                animate={heroInView ? 'visible' : 'hidden'}
                variants={fadeInUp}
                transition={{ delay: 0.3 }}
                className="text-xs sm:text-sm md:text-base text-gray-400 max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed px-2"
              >
                Full Stack Developer with <span className="text-[#d6b46a] font-semibold">6+ years</span> of experience building responsive, scalable, and user-friendly web interfaces using React.js, React Native, WordPress, Shopify, and modern frontend technologies. I convert Figma, Adobe XD, and PSD designs into pixel-perfect websites.
              </motion.p>

              {/* BUTTONS ROW FIX (Side by side on mobile too) */}
              <motion.div
                initial="hidden"
                animate={heroInView ? 'visible' : 'hidden'}
                variants={fadeInUp}
                transition={{ delay: 0.5 }}
                className="flex flex-row gap-2 sm:gap-4 justify-center mb-8 sm:mb-12 px-2"
              >
                <motion.div whileHover="hover" whileTap="tap" variants={{ hover: { scale: 1.05 }, tap: { scale: 0.95 } }} className="w-full sm:w-auto">
                  <Link to="/projects">
                    <button className="group relative px-2 py-2.5 sm:px-8 sm:py-3.5 rounded-lg font-semibold text-black overflow-hidden w-full text-[11px] sm:text-sm cursor-pointer">
                      <span className="absolute inset-0 bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] group-hover:from-[#e4c47f] group-hover:to-[#d6b46a] transition-all duration-300"></span>
                      <span className="relative flex items-center justify-center gap-1 sm:gap-2">
                        View My Work
                      </span>
                    </button>
                  </Link>
                </motion.div>

                <motion.div whileHover="hover" whileTap="tap" variants={{ hover: { scale: 1.05 }, tap: { scale: 0.95 } }} className="w-full sm:w-auto">
                  <Link to="/contact">
                    <button className="group px-2 py-2.5 sm:px-8 sm:py-3.5 rounded-lg font-semibold bg-transparent text-white border-2 border-white/20 hover:border-[#d6b46a] hover:bg-[#d6b46a]/10 transition-all duration-300 w-full text-[11px] sm:text-sm cursor-pointer">
                      <span className="flex items-center justify-center gap-1 sm:gap-2">
                        Get In Touch
                      </span>
                    </button>
                  </Link>
                </motion.div>
              </motion.div>

              {/* ===== STATS (Fixed Height, Smaller on mobile) ===== */}
              <motion.div
                initial="hidden"
                animate={heroInView ? 'visible' : 'hidden'}
                variants={staggerContainer}
                // 👇 gap-2 ko gap-4 (mobile) aur gap-6 (desktop) kar diya hai
                className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto px-2 sm:px-6 mt-6 sm:mt-10"
              >
                {stats.map((stat, index) => (
                  <motion.div key={index} variants={cardVariants} whileHover="hover" className="relative group h-full">
                    <div className={`bg-white/[0.03] rounded-xl p-4 sm:p-5 border border-white/10 h-full flex flex-col justify-center items-center shadow-lg hover:shadow-2xl hover:shadow-[#d6b46a]/10 transition-all duration-500 ${stat.ring} ring-1 ring-offset-1 ring-offset-black`}>

                      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-base sm:text-xl mb-2 sm:mb-3 mx-auto shadow-lg`}>
                        {stat.icon}
                      </div>

                      <div className="text-center mb-1">
                        <span className={`text-2xl sm:text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                          {stat.number}{stat.suffix}
                        </span>
                      </div>

                      <div className="text-center">
                        <div className="font-bold text-white text-[11px] sm:text-sm mb-0.5 leading-tight">{stat.label}</div>
                        <div className="text-gray-500 text-[10px] sm:text-xs">{stat.subtext}</div>
                      </div>

                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===================== TECH STACK (4 Cards per row on Mobile & Desktop) ===================== */}
        <motion.section
          ref={techRef}
          initial="hidden"
          animate={techInView ? 'visible' : 'hidden'}
          variants={sectionVariants}
          className="py-10 sm:py-16 px-2 sm:px-6 border-t border-white/5"
        >
          <div className="max-w-6xl mx-auto">
            <motion.div variants={fadeInUp} className="text-center mb-6 sm:mb-10">
              <div className="inline-block mb-3">
                <div className="w-10 h-0.5 bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] rounded-full mx-auto"></div>
              </div>
              <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
                My <span className="bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] bg-clip-text text-transparent">Technology Stack</span>
              </h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate={techInView ? 'visible' : 'hidden'}
              // Mobile aur Desktop dono par 4 columns
              className="grid grid-cols-4 gap-2 sm:gap-4 w-full max-w-5xl mx-auto"
            >
              {technologies.map((tech, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover="hover"
                  whileTap="tap"
                  className={`rounded-xl p-1.5 sm:p-4 border-2 text-center transition-all duration-300 flex flex-col justify-center items-center overflow-hidden ${tech.color}`}
                >
                  {/* Icon size adjusted for mobile */}
                  <div className="text-lg sm:text-3xl mb-1 sm:mb-2 flex justify-center w-full">
                    <FontAwesomeIcon icon={tech.icon} />
                  </div>
                  {/* Text size adjusted so 'WooCommerce' fits in 4 columns */}
                  <div className="font-medium text-[9px] sm:text-sm leading-tight w-full truncate">
                    {tech.name}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* ===================== PORTFOLIO SECTIONS (Icon + Heading in Row) ===================== */}
        <motion.section
          ref={portfolioRef}
          initial="hidden"
          animate={portfolioInView ? 'visible' : 'hidden'}
          variants={sectionVariants}
          className="py-10 sm:py-16 px-2 sm:px-6 border-t border-white/5"
        >
          <div className="max-w-6xl mx-auto">
            <motion.div variants={fadeInUp} className="text-center mb-6 sm:mb-10">
              <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
                Discover My Work
              </h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate={portfolioInView ? 'visible' : 'hidden'}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6"
            >
              {portfolioItems.map((item, index) => (
                <Link to={item.link} key={index} className="cursor-pointer">
                  <motion.div variants={cardVariants} whileHover="hover" whileTap="tap" className="group h-full">
                    <div className="bg-white/[0.03] rounded-xl p-4 sm:p-6 border border-white/10 hover:border-[#d6b46a]/40 transition-all duration-300 h-full relative overflow-hidden">
                      <div className="relative z-10">

                        {/* HEADING + ICON ROW */}
                        <div className="flex flex-row items-center gap-3 mb-3">
                          <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-r ${item.gradient} flex items-center justify-center text-black shrink-0 shadow-md`}>
                            <FontAwesomeIcon icon={item.icon} className="text-sm sm:text-lg" />
                          </div>
                          <h3 className="text-base sm:text-xl font-bold text-white group-hover:text-[#d6b46a] transition-colors leading-tight">
                            {item.title}
                          </h3>
                        </div>

                        <p className="text-gray-400 text-xs sm:text-sm mb-3">{item.desc}</p>

                        <div className="flex items-center text-[#d6b46a] font-medium text-xs sm:text-sm">
                          <span>Explore Section</span>
                          <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* ===================== CTA ===================== */}
        <motion.section
          ref={ctaRef}
          initial="hidden"
          animate={ctaInView ? 'visible' : 'hidden'}
          variants={sectionVariants}
          className="py-10 sm:py-16 px-4 sm:px-6"
        >
          <div className="max-w-4xl mx-auto text-center">
            <div className="relative">
              <motion.div
                className="bg-gradient-to-r from-[#d6b46a] to-[#b8944a] rounded-xl p-4 sm:p-8 overflow-hidden"
                initial={{ scale: 0.9 }}
                animate={ctaInView ? { scale: 1 } : { scale: 0.9 }}
                transition={{ duration: 0.6 }}
              >
                <div className="relative z-10">
                  <h2 className="text-base sm:text-2xl md:text-3xl font-bold text-black mb-2 sm:mb-4">
                    Let's Build Something Great Together!
                  </h2>
                  <p className="text-black/80 text-[11px] sm:text-sm mb-4 sm:mb-6 max-w-2xl mx-auto">
                    I'm available for freelance and remote work. Whether you need a React.js app, a WordPress site, a Shopify store, or full-stack development.
                  </p>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
                    <Link to="/contact">
                      <button className="inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-8 sm:py-3 rounded-lg font-semibold bg-black text-[#d6b46a] hover:bg-gray-900 transition-all duration-300 text-xs sm:text-base cursor-pointer">
                        <span>Start a Conversation</span>
                      </button>
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default Home;