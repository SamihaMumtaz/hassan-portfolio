import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useNavigate } from 'react-router-dom';

import {
  faGraduationCap, faLightbulb, faHeart, faBullseye, faCode, faRocket, faHandshake, faBuilding, faLaptopCode, faBriefcase
} from '@fortawesome/free-solid-svg-icons';

const About = () => {
  const navigate = useNavigate();

  const [heroRef, heroInView] = useInView({ threshold: 0.1 });
  const [storyRef, storyInView] = useInView({ threshold: 0.1 });
  const [valuesRef, valuesInView] = useInView({ threshold: 0.1 });
  const [timelineRef, timelineInView] = useInView({ threshold: 0.1 });
  const [ctaRef, ctaInView] = useInView({ threshold: 0.1 });

  const handleNavigation = (path) => {
    navigate(path);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  };

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: "backOut" } },
    hover: { y: -6, scale: 1.02, boxShadow: "0 15px 30px rgba(214,180,106,0.15)", borderColor: "rgba(214,180,106,0.4)", transition: { duration: 0.3 } }
  };

  const coreValues = [
    {
      title: "Clean & Scalable Code",
      description: "Writing maintainable, reusable components and structured frontend architecture.",
      icon: faCode,
      color: "from-[#d6b46a] to-[#b8944a]"
    },
    {
      title: "Pixel-Perfect Design",
      description: "Converting Figma, Adobe XD, and PSD designs into responsive interfaces.",
      icon: faLaptopCode,
      color: "from-[#e4c47f] to-[#d6b46a]"
    },
    {
      title: "User-Centric Approach",
      description: "Building responsive, cross-browser compatible, and user-friendly web apps.",
      icon: faHeart,
      color: "from-[#c9a558] to-[#d6b46a]"
    },
    {
      title: "Continuous Learning",
      description: "Staying updated with modern technologies, frameworks, and best practices.",
      icon: faGraduationCap,
      color: "from-[#d6b46a] to-[#8f6f2e]"
    },
    {
      title: "Team Collaboration",
      description: "Working effectively with designers, QA teams, and project managers.",
      icon: faHandshake,
      color: "from-[#e4c47f] to-[#d6b46a]"
    },
    {
      title: "Performance Optimization",
      description: "Focusing on speed, SEO best practices, and seamless user experiences.",
      icon: faBullseye,
      color: "from-[#d6b46a] to-[#7a5e24]"
    }
  ];

  const timeline = [
    {
      year: "2012",
      title: "FSc Pre-Engineering",
      company: "Quaid-e-Azam Comsats College, Lahore",
      description: "Completed intermediate education with a focus on science and mathematics.",
      icon: faBuilding
    },
    {
      year: "2018",
      title: "BS Software Engineering",
      company: "University of Management and Technology (UMT), Lahore",
      description: "Graduated with a degree in Software Engineering, building strong foundations in programming and software design.",
      icon: faGraduationCap
    },
    {
      year: "Nov 2018 - Present",
      title: "Frontend Developer",
      company: "Computan",
      description: "6+ years of experience developing responsive React.js interfaces, custom WordPress themes, and Shopify/WooCommerce stores.",
      icon: faBriefcase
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
        <section ref={heroRef} className="pt-4 pb-12 sm:pt-8 sm:pb-16 md:pt-12 md:pb-24 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              animate={heroInView ? "visible" : "hidden"}
              variants={fadeInUp}
              className="text-center"
            >
              <div className="inline-block mb-4 sm:mb-6">
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-[#d6b46a]/30 shadow-sm"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-2 h-2 rounded-full bg-[#d6b46a] animate-pulse" />
                  <span className="text-sm font-medium text-[#d6b46a]">About Me</span>
                </motion.div>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">
                <span className="bg-gradient-to-r from-[#d6b46a] via-[#e4c47f] to-[#d6b46a] bg-clip-text text-transparent">
                  Hassan Durrani
                </span>
              </h1>

              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-6">
                Full Stack Developer
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-gray-400 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed">
                Frontend Developer with <span className="text-[#d6b46a] font-semibold">6+ years of experience</span> building responsive, scalable, and user-friendly web interfaces using <span className="text-[#d6b46a] font-semibold">React.js, React Native, WordPress, Shopify</span>, and modern frontend technologies. I specialize in converting Figma, Adobe XD, and PSD designs into pixel-perfect, performance-focused websites.
              </p>

              {/* Buttons Row - Side by side on all sizes */}
              <div className="flex flex-row gap-2 sm:gap-4 justify-center w-full px-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleNavigation('/contact')}
                  className="group flex-1 sm:flex-none px-2 py-2.5 sm:px-8 sm:py-3 rounded-xl font-semibold text-black bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] transition-all duration-300 shadow-lg cursor-pointer flex justify-center items-center"
                >
                  <span className="flex items-center justify-center gap-1.5 sm:gap-3 text-[11px] xs:text-xs sm:text-base whitespace-nowrap">
                    Let's Connect
                    <svg className="w-3.5 h-3.5 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleNavigation('/projects')}
                  className="group flex-1 sm:flex-none px-2 py-2.5 sm:px-8 sm:py-3 rounded-xl font-semibold bg-transparent text-white border-2 border-white/20 hover:border-[#d6b46a] hover:bg-[#d6b46a]/10 transition-all duration-300 shadow-lg cursor-pointer flex justify-center items-center"
                >
                  <span className="flex items-center justify-center gap-1.5 sm:gap-3 text-[11px] xs:text-xs sm:text-base whitespace-nowrap">
                    View My Work
                  </span>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Journey Section */}
        <section ref={storyRef} className="py-10 sm:py-16 md:py-20 px-4 sm:px-6 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              animate={storyInView ? "visible" : "hidden"}
              variants={fadeInUp}
              className="text-center mb-8 sm:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                My <span className="bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] bg-clip-text text-transparent">Journey</span>
              </h2>
            </motion.div>

            {/* Grid updated: 1 col on mobile, 2 cols starting from 991px */}
            <div className="grid grid-cols-1 min-[991px]:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
              {/* Card 1 */}
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate={storyInView ? "visible" : "hidden"}
                whileHover={{ y: -5 }}
                className="bg-white/[0.03] rounded-2xl p-5 sm:p-8 border border-white/10 hover:border-[#d6b46a]/30 transition-colors h-full flex flex-col"
              >
                {/* Icon + Heading Row (All Sizes) */}
                <h3 className="text-base sm:text-xl md:text-2xl font-bold text-white mb-4 sm:mb-6 flex flex-row items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] flex items-center justify-center text-black shrink-0 shadow-md">
                    <FontAwesomeIcon icon={faLightbulb} className="text-xs sm:text-sm md:text-base" />
                  </div>
                  <span className="leading-tight">Professional Background</span>
                </h3>
                <div className="flex-grow">
                  <p className="text-gray-400 mb-3 sm:mb-4 text-xs sm:text-sm md:text-base leading-relaxed">
                    Since joining Computan in 2018, I've worked on multiple client projects involving React.js UI components, WordPress custom themes, Shopify theme customization, WooCommerce, and API integrations.
                  </p>
                  <p className="text-gray-400 text-xs sm:text-sm md:text-base leading-relaxed">
                    I also have basic working knowledge of database administration (MySQL) and Oracle CC&B operations, allowing me to support projects from frontend to backend.
                  </p>
                </div>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate={storyInView ? "visible" : "hidden"}
                transition={{ delay: 0.2 }}
                whileHover={{ y: -5 }}
                className="bg-white/[0.03] rounded-2xl p-5 sm:p-8 border border-white/10 hover:border-[#d6b46a]/30 transition-colors h-full flex flex-col"
              >
                {/* Icon + Heading Row (All Sizes) */}
                <h3 className="text-base sm:text-xl md:text-2xl font-bold text-white mb-4 sm:mb-6 flex flex-row items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] flex items-center justify-center text-black shrink-0 shadow-md">
                    <FontAwesomeIcon icon={faBullseye} className="text-xs sm:text-sm md:text-base" />
                  </div>
                  <span className="leading-tight">Goals & Specialization</span>
                </h3>
                <div className="flex-grow">
                  <p className="text-gray-400 mb-3 sm:mb-4 text-xs sm:text-sm md:text-base leading-relaxed">
                    I specialize in creating pixel-perfect frontend components and responsive layouts from Figma, XD, or PSD designs. My goal is to deliver high-performance, scalable, and SEO-friendly websites.
                  </p>
                  <p className="text-gray-400 text-xs sm:text-sm md:text-base leading-relaxed">
                    I am adept at working in remote environments, collaborating with international clients, and handling multiple projects simultaneously with a focus on clean code and user experience.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section ref={valuesRef} className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              animate={valuesInView ? "visible" : "hidden"}
              variants={fadeInUp}
              className="text-center mb-8 sm:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Core <span className="bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] bg-clip-text text-transparent">Values</span>
              </h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate={valuesInView ? "visible" : "hidden"}
              // 1 col by default (for <= 320px), 2 cols from 375px onwards, 3 cols from 991px onwards
              className="grid grid-cols-1 min-[375px]:grid-cols-2 min-[991px]:grid-cols-3 gap-3 sm:gap-4 md:gap-6"
            >
              {coreValues.map((value, index) => (
                <motion.div key={index} variants={cardVariants} whileHover="hover">
                  <div className="bg-white/[0.03] rounded-xl p-3 sm:p-5 md:p-6 border border-white/10 h-full transition-all duration-300 flex flex-col justify-start">

                    {/* Icon & Heading Row (All Sizes) */}
                    <div className="flex flex-row items-center gap-2 sm:gap-3 mb-2 sm:mb-4">
                      <div className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-r ${value.color} flex items-center justify-center text-black text-xs sm:text-base md:text-xl shrink-0 shadow-md`}>
                        <FontAwesomeIcon icon={value.icon} />
                      </div>
                      <h3 className="text-sm sm:text-base md:text-lg font-bold text-white leading-tight">
                        {value.title}
                      </h3>
                    </div>

                    <p className="text-gray-400 text-[11px] sm:text-xs md:text-sm leading-snug sm:leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Timeline Section */}
        <section ref={timelineRef} className="py-10 sm:py-16 md:py-20 px-3 sm:px-6 border-t border-white/5">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              animate={timelineInView ? "visible" : "hidden"}
              variants={fadeInUp}
              className="text-center mb-8 sm:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Career <span className="bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] bg-clip-text text-transparent">Journey</span>
              </h2>
            </motion.div>

            <div className="relative">
              {/* Center Line - Only visible on 991px and above (Desktop) */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 sm:w-1 bg-gradient-to-b from-[#d6b46a] via-[#e4c47f] to-[#d6b46a] hidden min-[991px]:block"></div>

              <div className="space-y-4 sm:space-y-6 md:space-y-10">
                {timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 0 }}
                    animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.15 }}
                    className={`relative min-[991px]:w-1/2 ${index % 2 === 0
                        ? 'min-[991px]:pr-8 min-[991px]:left-0'
                        : 'min-[991px]:pl-8 min-[991px]:left-1/2'
                      }`}
                  >
                    <div className="bg-white/[0.03] rounded-xl p-3.5 sm:p-5 md:p-6 border border-white/10 hover:border-[#d6b46a]/30 transition-colors shadow-lg relative">

                      {/* Header: Icon, Title, Year - Always in a row */}
                      <div className="flex flex-row items-start sm:items-center justify-between gap-2 mb-2.5 sm:mb-3">

                        {/* Icon & Title Row */}
                        <div className="flex flex-row items-start sm:items-center gap-2 sm:gap-3 flex-1 pr-1">
                          <div className="flex-shrink-0 w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-[#d6b46a] to-[#e4c47f] flex items-center justify-center text-black shadow-md mt-0.5 sm:mt-0">
                            <FontAwesomeIcon icon={item.icon} className="text-[10px] sm:text-sm md:text-base" />
                          </div>
                          {/* Removed truncate so it wraps nicely on 320px */}
                          <h3 className="text-[13px] sm:text-lg md:text-xl font-bold text-white leading-tight">
                            {item.title}
                          </h3>
                        </div>

                        {/* Year Badge */}
                        <span className="text-[9px] sm:text-xs md:text-sm font-semibold text-[#d6b46a] bg-[#d6b46a]/10 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md shrink-0 w-fit whitespace-nowrap mt-0.5 sm:mt-0">
                          {item.year}
                        </span>
                      </div>

                      {/* Company & Description */}
                      <div className="pl-9 sm:pl-[3.25rem] md:pl-[3.75rem]">
                        <div className="text-[#d6b46a] font-medium mb-1 text-[11px] sm:text-sm md:text-base">
                          {item.company}
                        </div>
                        <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* Dot for Desktop Timeline */}
                      <div className={`absolute top-1/2 transform -translate-y-1/2 w-4 h-4 rounded-full bg-black border-4 border-[#d6b46a] hidden min-[991px]:block z-10
                        ${index % 2 === 0 ? '-right-2' : '-left-2'}
                      `}></div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <motion.section
          ref={ctaRef}
          initial="hidden"
          animate={ctaInView ? "visible" : "hidden"}
          variants={sectionVariants}
          className="py-12 sm:py-16 md:py-20 px-4 sm:px-6"
        >
          <div className="max-w-4xl mx-auto text-center">
            <div className="relative">
              <motion.div
                className="bg-gradient-to-r from-[#d6b46a] to-[#b8944a] rounded-xl sm:rounded-2xl lg:rounded-3xl p-5 sm:p-8 lg:p-12 overflow-hidden"
                initial={{ scale: 0.9 }}
                animate={ctaInView ? { scale: 1 } : { scale: 0.9 }}
                transition={{ duration: 0.6 }}
              >
                <div className="relative z-10">
                  <h2 className="text-lg sm:text-3xl md:text-4xl font-bold text-black mb-2 sm:mb-4">
                    Ready to Start a Project?
                  </h2>
                  <p className="text-black/80 text-[11px] sm:text-sm md:text-base mb-5 sm:mb-8 max-w-2xl mx-auto font-medium leading-relaxed">
                    With 6+ years of experience in React.js, WordPress, and Shopify, I'm ready to contribute to your next big project. Let's build something amazing together!
                  </p>

                  {/* Buttons Container - Always Row */}
                  <div className="flex flex-row gap-2 sm:gap-4 justify-center items-center w-full px-1">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleNavigation('/projects')}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center px-2 py-2.5 sm:px-8 sm:py-3 rounded-lg font-semibold bg-black text-[#d6b46a] hover:bg-gray-900 transition-all duration-300 text-[11px] xs:text-xs sm:text-base cursor-pointer whitespace-nowrap"
                    >
                      <span>View My Projects</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleNavigation('/contact')}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center px-2 py-2.5 sm:px-8 sm:py-3 rounded-lg font-semibold bg-transparent text-black border-2 border-black hover:bg-black/10 transition-all duration-300 text-[11px] xs:text-xs sm:text-base cursor-pointer whitespace-nowrap"
                    >
                      <span>Contact Me</span>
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

export default About;