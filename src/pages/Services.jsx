import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useNavigate } from 'react-router-dom';

import {
  faCode, faPalette, faMobileAlt, faRocket, faCogs, faDesktop, faHandshake, faLightbulb, faTools
} from '@fortawesome/free-solid-svg-icons';

const Services = () => {
  const navigate = useNavigate();
  
  const [heroRef, heroInView] = useInView({ threshold: 0.1 });
  const [servicesRef, servicesInView] = useInView({ threshold: 0.1 });
  const [processRef, processInView] = useInView({ threshold: 0.1 });
  const [ctaRef, ctaInView] = useInView({ threshold: 0.1 });

  const handleNavigation = (path) => {
    document.body.style.opacity = '0.8';
    setTimeout(() => {
      navigate(path);
    }, 300);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: { 
        duration: 0.6,
        ease: "backOut"
      }
    },
    hover: {
      y: -10,
      scale: 1.05,
      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
      transition: { duration: 0.3 }
    }
  };

  const services = [
    {
      title: 'Frontend Development',
      description: 'Building responsive, interactive user interfaces with React.js, Vue.js, and modern JavaScript frameworks',
      icon: faCode,
      gradient: 'from-blue-500 to-cyan-500',
      features: ['Responsive Design', 'React Development', 'Performance Optimization', 'Cross-browser Compatibility']
    },
    {
      title: 'UI/UX Design',
      description: 'Creating intuitive and visually appealing user experiences that drive engagement and conversions',
      icon: faPalette,
      gradient: 'from-purple-500 to-pink-500',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems']
    },
    {
      title: 'Web Application Development',
      description: 'Developing full-stack web applications with modern architectures and scalable solutions',
      icon: faDesktop,
      gradient: 'from-green-500 to-emerald-500',
      features: ['MERN Stack', 'REST APIs', 'Real-time Features', 'Database Design']
    },
    {
      title: 'Mobile-First Development',
      description: 'Optimizing websites and applications for seamless mobile experiences across all devices',
      icon: faMobileAlt,
      gradient: 'from-red-500 to-orange-500',
      features: ['Responsive Layouts', 'Touch Optimization', 'Progressive Web Apps', 'Mobile Performance']
    },
    {
      title: 'Website Optimization',
      description: 'Improving website speed, performance, and SEO for better user experience and rankings',
      icon: faRocket,
      gradient: 'from-yellow-500 to-amber-500',
      features: ['Speed Optimization', 'SEO Best Practices', 'Accessibility', 'Security']
    },
    {
      title: 'Maintenance & Support',
      description: 'Ongoing support, updates, and maintenance to keep your website running smoothly',
      icon: faCogs,
      gradient: 'from-indigo-500 to-blue-500',
      features: ['Regular Updates', 'Bug Fixes', 'Security Patches', 'Performance Monitoring']
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'Understanding your requirements and planning the project architecture',
      icon: faLightbulb
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      description: 'Creating wireframes, mockups, and interactive prototypes',
      icon: faPalette
    },
    {
      step: '03',
      title: 'Development',
      description: 'Building the solution with clean, maintainable code',
      icon: faCode
    },
    {
      step: '04',
      title: 'Testing & Quality',
      description: 'Rigorous testing across devices and browsers',
      icon: faTools
    },
    {
      step: '05',
      title: 'Deployment',
      description: 'Launching and deploying the final product',
      icon: faRocket
    },
    {
      step: '06',
      title: 'Support & Maintenance',
      description: 'Ongoing support and regular updates',
      icon: faHandshake
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 overflow-hidden"
    >
      
      <motion.div 
        className="absolute top-10 sm:top-20 left-5 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-2xl sm:blur-3xl opacity-20"
        animate={{
          x: [0, 20, 0],
          y: [0, -30, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
      />

      <motion.div 
        className="absolute top-40 right-5 sm:right-10 w-48 h-48 sm:w-72 sm:h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-2xl sm:blur-3xl opacity-20"
        animate={{
          x: [0, -15, 0],
          y: [0, 20, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          delay: 1,
          ease: "easeInOut"
        }}
      />

      <div className="relative z-10">
        
        <section ref={heroRef} className="pt-20 pb-12 sm:pt-24 sm:pb-16 md:pt-32 md:pb-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center">
              
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-block mb-4 sm:mb-6 md:mb-8"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/80 backdrop-blur-sm border border-blue-100 shadow-sm">
                  <motion.div 
                    className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-blue-500"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="text-xs sm:text-sm font-medium text-blue-700">Professional Services</span>
                </div>
              </motion.div>

              <motion.h1 
                initial="hidden"
                animate={heroInView ? "visible" : "hidden"}
                variants={fadeInUp}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-3 sm:mb-4"
              >
                My <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Services</span>
              </motion.h1>

              <motion.p 
                initial="hidden"
                animate={heroInView ? "visible" : "hidden"}
                variants={fadeInUp}
                transition={{ delay: 0.3 }}
                className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8 sm:mb-12"
              >
                Comprehensive web development and design services tailored to meet your business needs and exceed expectations.
              </motion.p>

              <motion.div 
                initial="hidden"
                animate={heroInView ? "visible" : "hidden"}
                variants={staggerContainer}
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto"
              >
                {[
                  { icon: '⚡', title: 'Fast Delivery', desc: 'Efficient project execution' },
                  { icon: '🎯', title: 'Quality Focus', desc: 'Attention to detail' },
                  { icon: '🤝', title: 'Client-Centric', desc: 'Your vision, our priority' },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    variants={cardVariants}
                    className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-sm"
                  >
                    <div className="text-3xl mb-3">{item.icon}</div>
                    <div className="font-bold text-gray-900 text-lg mb-1">{item.title}</div>
                    <div className="text-gray-600 text-sm">{item.desc}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        <section ref={servicesRef} className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-white/50">
          <div className="max-w-6xl mx-auto">
            <motion.div 
              initial="hidden"
              animate={servicesInView ? "visible" : "hidden"}
              variants={fadeInUp}
              className="text-center mb-8 sm:mb-10 md:mb-12"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                What I <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Offer</span>
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base md:text-lg">
                Comprehensive solutions to transform your ideas into exceptional digital experiences
              </p>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              animate={servicesInView ? "visible" : "hidden"}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover="hover"
                  className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-gray-200 shadow-sm group"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center text-white text-xl mb-4 sm:mb-5`}>
                    <FontAwesomeIcon icon={service.icon} />
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-4">
                    {service.description}
                  </p>
                  
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="text-sm font-medium text-gray-700 mb-2">Includes:</div>
                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-6"
                  >
                    <button
                      onClick={() => handleNavigation('/contact')}
                      className="w-full py-2.5 rounded-lg font-medium bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-purple-500 hover:to-blue-500 transition-all text-sm cursor-pointer"
                    >
                      Get Started
                    </button>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section ref={processRef} className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div 
              initial="hidden"
              animate={processInView ? "visible" : "hidden"}
              variants={fadeInUp}
              className="text-center mb-8 sm:mb-10 md:mb-12"
            >
              <div className="inline-block mb-3 sm:mb-4">
                <div className="w-10 h-0.5 sm:w-12 sm:h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mx-auto"></div>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Process</span>
              </h2>
              <p className="text-gray-600 max-w-3xl mx-auto text-sm sm:text-base md:text-lg">
                A structured approach to ensure quality, efficiency, and success in every project
              </p>
            </motion.div>

            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 sm:w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 hidden lg:block"></div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                {processSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    animate={processInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`relative ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8 lg:col-start-2'}`}
                  >
                    <div className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-gray-200 shadow-sm">
                      <div className="flex items-start gap-4 sm:gap-6">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white">
                            <div className="text-lg sm:text-xl font-bold">{step.step}</div>
                          </div>
                        </div>
                        <div className="flex-grow">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white">
                              <FontAwesomeIcon icon={step.icon} className="text-sm" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-gray-900">{step.title}</h3>
                          </div>
                          <p className="text-gray-600 text-sm sm:text-base">{step.description}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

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
                className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl sm:rounded-2xl lg:rounded-3xl p-5 sm:p-6 md:p-8 lg:p-12 overflow-hidden"
                initial={{ scale: 0.9 }}
                animate={ctaInView ? { scale: 1 } : { scale: 0.9 }}
                transition={{ duration: 0.6 }}
              >
                <motion.div
                  className="absolute -top-6 -left-6 sm:-top-8 sm:-left-8 w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-white/10 rounded-full"
                  animate={{
                    y: [0, 10, 0],
                    x: [0, 8, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <motion.div
                  className="absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-white/10 rounded-full"
                  animate={{
                    y: [0, -10, 0],
                    x: [0, -8, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: 1,
                    ease: "easeInOut"
                  }}
                />

                <div className="relative z-10">
                  <motion.h2
                    className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4 md:mb-6 px-2"
                    animate={{
                      scale: [1, 1.01, 1]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    Ready to Start Your Project?
                  </motion.h2>
                  <p className="text-blue-100 text-sm sm:text-base md:text-lg mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto px-2">
                    Let's discuss your requirements and create a custom solution that perfectly matches your vision.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-block"
                    >
                      <button
                        onClick={() => handleNavigation('/contact')}
                        className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-lg sm:rounded-xl font-semibold 
                          bg-white text-blue-600 hover:bg-blue-50 transition-all duration-300 shadow-md sm:shadow-lg text-sm sm:text-base md:text-lg cursor-pointer"
                      >
                        <span>Get Free Consultation</span>
                        <motion.svg
                          className="w-4 h-4 sm:w-5 sm:h-5"
                          animate={{
                            rotate: [0, 8, 0]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                        </motion.svg>
                      </button>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-block"
                    >
                      <button
                        onClick={() => handleNavigation('/projects')}
                        className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-lg sm:rounded-xl font-semibold 
                          bg-white/20 text-white border-2 border-white/30 hover:bg-white/30 hover:border-white/50 transition-all duration-300 shadow-md sm:shadow-lg text-sm sm:text-base md:text-lg cursor-pointer"
                      >
                        <span>View My Work</span>
                        <motion.svg
                          className="w-4 h-4 sm:w-5 sm:h-5"
                          animate={{
                            rotate: [0, 8, 0]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: 0.5,
                            ease: "easeInOut"
                          }}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                        </motion.svg>
                      </button>
                    </motion.div>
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

export default Services;