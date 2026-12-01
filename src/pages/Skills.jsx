import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useNavigate } from 'react-router-dom';

import {
  faCode, faPalette, faDesktop, faDatabase, faTools, faRocket, faLightbulb, faServer, faPaintBrush,
  faLayerGroup, faCogs, faGem, faCodeBranch, faExpandAlt, faNetworkWired, faShoppingCart, faMobileAlt, faBriefcase
} from '@fortawesome/free-solid-svg-icons';
import {
  faHtml5, faCss3Alt, faJsSquare, faReact, faNodeJs, faBootstrap, faGitAlt, faGithub, faNpm, faFigma, faWordpress, faShopify
} from '@fortawesome/free-brands-svg-icons';

const Skills = () => {
  const navigate = useNavigate();

  const [heroRef, heroInView] = useInView({ threshold: 0.1 });
  const [frontendRef, frontendInView] = useInView({ threshold: 0.1 });
  const [cmsRef, cmsInView] = useInView({ threshold: 0.1 });
  const [ecommerceRef, ecommerceInView] = useInView({ threshold: 0.1 });
  const [toolsRef, toolsInView] = useInView({ threshold: 0.1 });
  const [expertiseRef, expertiseInView] = useInView({ threshold: 0.1 });
  const [ctaRef, ctaInView] = useInView({ threshold: 0.1 });

  const handleNavigation = (path) => {
    navigate(path);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: "backOut" } },
    hover: { y: -6, scale: 1.02, boxShadow: "0 15px 30px rgba(214,180,106,0.15)", borderColor: "rgba(214,180,106,0.4)", transition: { duration: 0.3 } }
  };

  // Actual Skills from Document
  const frontendSkills = [
    { skill: 'React.js', level: 90, icon: faReact, color: 'from-[#d6b46a] to-[#b8944a]' },
    { skill: 'JavaScript (ES6+)', level: 88, icon: faJsSquare, color: 'from-[#e4c47f] to-[#d6b46a]' },
    { skill: 'HTML5 / CSS3 / SCSS', level: 95, icon: faHtml5, color: 'from-[#c9a558] to-[#d6b46a]' },
    { skill: 'React Native', level: 75, icon: faMobileAlt, color: 'from-[#d6b46a] to-[#8f6f2e]' },
    { skill: 'Bootstrap / Tailwind', level: 85, icon: faBootstrap, color: 'from-[#e4c47f] to-[#d6b46a]' },
    { skill: 'jQuery', level: 80, icon: faCode, color: 'from-[#d6b46a] to-[#7a5e24]' },
  ];

  const cmsSkills = [
    { skill: 'WordPress', level: 95, icon: faWordpress, color: 'from-[#d6b46a] to-[#b8944a]' },
    { skill: 'Elementor / WPBakery', level: 90, icon: faLayerGroup, color: 'from-[#e4c47f] to-[#d6b46a]' },
    { skill: 'ACF (Advanced Custom Fields)', level: 85, icon: faCogs, color: 'from-[#c9a558] to-[#d6b46a]' },
    { skill: 'Custom Theme Development', level: 85, icon: faCodeBranch, color: 'from-[#d6b46a] to-[#8f6f2e]' },
  ];

  const ecommerceSkills = [
    { skill: 'Shopify / Liquid', level: 90, icon: faShopify, color: 'from-[#d6b46a] to-[#b8944a]' },
    { skill: 'WooCommerce', level: 85, icon: faShoppingCart, color: 'from-[#e4c47f] to-[#d6b46a]' },
    { skill: 'Payment Gateways', level: 80, icon: faGem, color: 'from-[#c9a558] to-[#d6b46a]' },
    { skill: 'API Integrations', level: 85, icon: faNetworkWired, color: 'from-[#d6b46a] to-[#7a5e24]' },
  ];

  const tools = [
    { name: 'Git', icon: faGitAlt, color: 'border-orange-400/30 bg-orange-400/5 text-orange-400' },
    { name: 'GitHub', icon: faGithub, color: 'border-gray-400/30 bg-gray-400/5 text-gray-300' },
    { name: 'VS Code', icon: faDesktop, color: 'border-blue-400/30 bg-blue-400/5 text-blue-400' },
    { name: 'Figma', icon: faFigma, color: 'border-purple-400/30 bg-purple-400/5 text-purple-400' },
    { name: 'MySQL', icon: faDatabase, color: 'border-cyan-400/30 bg-cyan-400/5 text-cyan-400' },
    { name: 'npm', icon: faNpm, color: 'border-red-400/30 bg-red-400/5 text-red-400' },
    { name: 'REST APIs', icon: faServer, color: 'border-indigo-400/30 bg-indigo-400/5 text-indigo-400' },
    { name: 'Postman', icon: faTools, color: 'border-orange-300/30 bg-orange-300/5 text-orange-300' },
    { name: 'Bootstrap', icon: faBootstrap, color: 'border-purple-500/30 bg-purple-500/5 text-purple-500' },
  ];

  const expertise = [
    {
      title: 'Frontend Development',
      description: 'Building responsive, interactive UIs with React.js, React Native, and modern CSS frameworks.',
      icon: faReact,
      gradient: 'from-[#d6b46a] to-[#b8944a]',
      features: ['React.js', 'React Native', 'JavaScript ES6+', 'SCSS/Tailwind']
    },
    {
      title: 'WordPress Development',
      description: 'Custom theme development, plugin integration, and full-site builds using Gutenberg and Elementor.',
      icon: faWordpress,
      gradient: 'from-[#e4c47f] to-[#d6b46a]',
      features: ['Custom Themes', 'Gutenberg', 'ACF', 'Plugin Customization']
    },
    {
      title: 'eCommerce Solutions',
      description: 'Building scalable online stores with Shopify and WooCommerce, including payment gateways.',
      icon: faShoppingCart,
      gradient: 'from-[#c9a558] to-[#d6b46a]',
      features: ['Shopify Liquid', 'WooCommerce', 'Payment Gateways', 'Shipping APIs']
    },
    {
      title: 'Design to Code',
      description: 'Converting Figma, Adobe XD, and PSD designs into pixel-perfect, cross-browser compatible interfaces.',
      icon: faPalette,
      gradient: 'from-[#d6b46a] to-[#8f6f2e]',
      features: ['Figma to React', 'XD to WordPress', 'PSD to HTML', 'Responsive Design']
    },
    {
      title: 'API & Database',
      description: 'Integrating REST APIs and managing basic database administration (MySQL) and backend operations.',
      icon: faDatabase,
      gradient: 'from-[#e4c47f] to-[#d6b46a]',
      features: ['REST APIs', 'MySQL', 'Oracle CC&B', 'Data Migration']
    },
    {
      title: 'Performance & SEO',
      description: 'Optimizing website speed, core web vitals, and implementing SEO best practices.',
      icon: faRocket,
      gradient: 'from-[#d6b46a] to-[#7a5e24]',
      features: ['Speed Optimization', 'Cross-Browser', 'SEO Best Practices', 'Accessibility']
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-black overflow-hidden text-white"
    >
      <div className="relative z-10">

        {/* Hero Section */}
        <section ref={heroRef} className="pt-6 pb-10 sm:pt-8 sm:pb-16 md:pt-12 md:pb-24 px-3 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center">

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-block mb-3 sm:mb-6 md:mb-8"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-[#d6b46a]/30 shadow-sm">
                  <motion.div
                    className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#d6b46a]"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="text-[9px] xs:text-[10px] sm:text-xs font-medium text-[#d6b46a]">Technical Excellence</span>
                </div>
              </motion.div>

              <motion.h1
                initial="hidden"
                animate={heroInView ? "visible" : "hidden"}
                variants={fadeInUp}
                className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 leading-tight"
              >
                Technical <span className="bg-gradient-to-r from-[#d6b46a] via-[#e4c47f] to-[#d6b46a] bg-clip-text text-transparent">Mastery & Skills</span>
              </motion.h1>

              <motion.p
                initial="hidden"
                animate={heroInView ? "visible" : "hidden"}
                variants={fadeInUp}
                transition={{ delay: 0.3 }}
                className="text-xs sm:text-sm md:text-base text-gray-400 max-w-3xl mx-auto mb-6 sm:mb-10 leading-relaxed px-1 sm:px-2"
              >
                A comprehensive skillset spanning modern web technologies, CMS development, eCommerce solutions, and full-stack capabilities built over 6+ years.
              </motion.p>

              {/* Stats Grid */}
              <motion.div
                initial="hidden"
                animate={heroInView ? "visible" : "hidden"}
                variants={staggerContainer}
                className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 md:gap-6 max-w-4xl mx-auto px-1 sm:px-2"
              >
                {[
                  { number: '6+', label: 'Years Experience', color: 'from-[#d6b46a] to-[#b8944a]' },
                  { number: '20+', label: 'Technologies', color: 'from-[#e4c47f] to-[#d6b46a]' },
                  { number: '90%', label: 'Frontend Expertise', color: 'from-[#c9a558] to-[#d6b46a]' },
                  { number: '100+', label: 'Projects Delivered', color: 'from-[#d6b46a] to-[#8f6f2e]' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    variants={cardVariants}
                    className="bg-white/[0.03] rounded-xl p-3 sm:p-5 border border-white/10 shadow-sm flex flex-col justify-center items-center text-center"
                  >
                    <div className={`text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1 sm:mb-2`}>
                      {stat.number}
                    </div>
                    <div className="text-gray-400 text-[9px] xs:text-[10px] sm:text-xs leading-tight">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Frontend Skills */}
        <section ref={frontendRef} className="py-10 sm:py-16 md:py-20 px-3 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden" animate={frontendInView ? "visible" : "hidden"} variants={fadeInUp}
              className="text-center mb-6 sm:mb-10"
            >
              <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-white mb-2 sm:mb-4 px-2">
                <span className="bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] bg-clip-text text-transparent">Core Frontend</span> Technologies
              </h2>
            </motion.div>

            <motion.div
              variants={staggerContainer} initial="hidden" animate={frontendInView ? "visible" : "hidden"}
              className="grid grid-cols-1 sm:grid-cols-2 min-[991px]:grid-cols-3 gap-3 sm:gap-6"
            >
              {frontendSkills.map((item, index) => (
                <motion.div key={index} variants={cardVariants} whileHover="hover"
                  // Size matched with eCommerce section (chota size, p-3 sm:p-4)
                  className="bg-white/[0.03] rounded-lg p-3 sm:p-4 border border-white/10 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <FontAwesomeIcon icon={item.icon} className="text-[#d6b46a] text-sm shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-white break-words">{item.skill}</span>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#d6b46a] whitespace-nowrap">{item.level}%</span>
                  </div>
                  {/* Patli bar (h-1) exactly like eCommerce */}
                  <div className="w-full bg-white/10 rounded-full h-1">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={frontendInView ? { width: `${item.level}%` } : { width: 0 }}
                      transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
                      className={`h-1 rounded-full bg-gradient-to-r ${item.color}`}
                    ></motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CMS & eCommerce Skills */}
        <section ref={cmsRef} className="py-10 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden" animate={cmsInView ? "visible" : "hidden"} variants={fadeInUp}
              className="text-center mb-6 sm:mb-10"
            >
              <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-white mb-2 sm:mb-4">
                CMS & <span className="bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] bg-clip-text text-transparent">eCommerce</span> Platforms
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* WordPress Column */}
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#d6b46a] mb-3 sm:mb-4 flex items-center gap-2">
                  <FontAwesomeIcon icon={faWordpress} /> WordPress
                </h3>
                <motion.div variants={staggerContainer} initial="hidden" animate={cmsInView ? "visible" : "hidden"} className="space-y-3 sm:space-y-4">
                  {cmsSkills.map((item, index) => (
                    <motion.div key={index} variants={cardVariants} className="bg-white/[0.03] rounded-lg p-3 sm:p-4 border border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <FontAwesomeIcon icon={item.icon} className="text-[#d6b46a] text-sm shrink-0" />
                          <span className="text-xs sm:text-sm font-medium text-white break-words">{item.skill}</span>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-[#d6b46a] whitespace-nowrap">{item.level}%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-1">
                        <motion.div initial={{ width: 0 }} animate={cmsInView ? { width: `${item.level}%` } : {}} transition={{ duration: 1.5, delay: index * 0.1 }}
                          className={`h-1 rounded-full bg-gradient-to-r ${item.color}`}></motion.div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* eCommerce Column */}
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#d6b46a] mb-3 sm:mb-4 flex items-center gap-2">
                  <FontAwesomeIcon icon={faShoppingCart} /> eCommerce
                </h3>
                <motion.div ref={ecommerceRef} variants={staggerContainer} initial="hidden" animate={ecommerceInView ? "visible" : "hidden"} className="space-y-3 sm:space-y-4">
                  {ecommerceSkills.map((item, index) => (
                    <motion.div key={index} variants={cardVariants} className="bg-white/[0.03] rounded-lg p-3 sm:p-4 border border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <FontAwesomeIcon icon={item.icon} className="text-[#d6b46a] text-sm shrink-0" />
                          <span className="text-xs sm:text-sm font-medium text-white break-words">{item.skill}</span>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-[#d6b46a] whitespace-nowrap">{item.level}%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-1">
                        <motion.div initial={{ width: 0 }} animate={ecommerceInView ? { width: `${item.level}%` } : {}} transition={{ duration: 1.5, delay: index * 0.1 }}
                          className={`h-1 rounded-full bg-gradient-to-r ${item.color}`}></motion.div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Tools */}
        <section ref={toolsRef} className="py-10 sm:py-16 md:py-20 px-3 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden" animate={toolsInView ? "visible" : "hidden"} variants={fadeInUp}
              className="text-center mb-6 sm:mb-10"
            >
              <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-white mb-2 px-2">
                Development <span className="bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] bg-clip-text text-transparent">Tools</span>
              </h2>
            </motion.div>

            <motion.div
              variants={staggerContainer} initial="hidden" animate={toolsInView ? "visible" : "hidden"}
              // Har size par 3 columns (3 cards per row)
              className="grid grid-cols-3 gap-2 sm:gap-4"
            >
              {tools.map((tool, index) => (
                <motion.div key={index} variants={cardVariants} whileHover="hover"
                  className={`rounded-xl p-2 sm:p-5 text-center border-2 ${tool.color} transition-all duration-300 hover:scale-105 flex flex-col justify-center items-center overflow-hidden`}
                >
                  {/* Icon size adjusted for mobile to fit 3 cards */}
                  <div className="text-lg sm:text-3xl mb-1 sm:mb-2">
                    <FontAwesomeIcon icon={tool.icon} />
                  </div>
                  {/* Text size adjusted so long names fit */}
                  <div className="font-medium text-[9px] sm:text-sm w-full truncate text-center">
                    {tool.name}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Expertise */}
        <section ref={expertiseRef} className="py-10 sm:py-16 md:py-20 px-3 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden" animate={expertiseInView ? "visible" : "hidden"} variants={fadeInUp}
              className="text-center mb-6 sm:mb-10"
            >
              <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-white mb-2 px-2">
                Professional <span className="bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] bg-clip-text text-transparent">Expertise</span>
              </h2>
            </motion.div>

            <motion.div
              variants={staggerContainer} initial="hidden" animate={expertiseInView ? "visible" : "hidden"}
              // Mobile: 1 col, Tablet: 2 col, 991px+: 3 col (Desktop)
              className="grid grid-cols-1 sm:grid-cols-2 min-[991px]:grid-cols-3 gap-3 sm:gap-6"
            >
              {expertise.map((item, index) => (
                <motion.div key={index} variants={cardVariants} whileHover="hover"
                  className="group relative bg-white/[0.03] rounded-xl p-3.5 sm:p-5 md:p-6 border border-white/10 hover:border-[#d6b46a]/40 transition-all duration-300 overflow-hidden flex flex-col h-full"
                >

                  {/* Icon + Heading Row (All Sizes) */}
                  <div className="flex flex-row items-center gap-2.5 sm:gap-4 mb-2 sm:mb-3">
                    <div className={`relative w-9 h-9 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-r ${item.gradient} flex items-center justify-center text-black text-sm sm:text-xl shadow-md group-hover:scale-110 transition-transform duration-300 shrink-0`}>
                      <FontAwesomeIcon icon={item.icon} />
                    </div>
                    <h3 className="relative text-[15px] sm:text-lg md:text-xl font-bold text-white group-hover:text-[#d6b46a] transition-all duration-300 leading-tight">
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="relative text-gray-400 text-[11px] sm:text-sm mb-3 sm:mb-4 leading-relaxed flex-grow">
                    {item.description}
                  </p>

                  {/* Features/Tags */}
                  <div className="relative mt-auto">
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {item.features.map((feature, featureIndex) => (
                        <span key={featureIndex} className="px-2 py-0.5 sm:py-1 bg-white/5 text-gray-300 rounded-md text-[9px] sm:text-[11px] font-medium border border-white/10">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <motion.section
          ref={ctaRef} initial="hidden" animate={ctaInView ? "visible" : "hidden"} variants={sectionVariants}
          className="py-10 sm:py-16 md:py-20 px-4 sm:px-6"
        >
          <div className="max-w-4xl mx-auto text-center">
            <div className="relative">
              <motion.div
                className="bg-gradient-to-r from-[#d6b46a] to-[#b8944a] rounded-xl p-5 sm:p-8 md:p-12 overflow-hidden"
                initial={{ scale: 0.9 }} animate={ctaInView ? { scale: 1 } : { scale: 0.9 }} transition={{ duration: 0.6 }}
              >
                <div className="relative z-10">
                  <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-black mb-2 sm:mb-4">
                    Ready to Build the Future?
                  </h2>
                  <p className="text-black/80 text-xs sm:text-sm md:text-base mb-6 sm:mb-8 max-w-2xl mx-auto font-medium">
                    With 6+ years of experience and a commitment to continuous learning, I'm equipped to deliver exceptional web solutions.
                  </p>

                  <div className="flex flex-row gap-2 sm:gap-4 justify-center items-center px-1">
                    <motion.button
                      whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                      onClick={() => handleNavigation('/projects')}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center px-2 py-2.5 sm:px-8 sm:py-3 rounded-lg font-semibold bg-black text-[#d6b46a] hover:bg-gray-900 transition-all duration-300 text-[11px] sm:text-base cursor-pointer whitespace-nowrap"
                    >
                      <span>Explore My Work</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                      onClick={() => handleNavigation('/contact')}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center px-2 py-2.5 sm:px-8 sm:py-3 rounded-lg font-semibold bg-transparent text-black border-2 border-black hover:bg-black/10 transition-all duration-300 text-[11px] sm:text-base cursor-pointer whitespace-nowrap"
                    >
                      <span>Start a Conversation</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

      </div>
    </motion.div>
  );
};

export default Skills;