import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useNavigate } from 'react-router-dom';
import {
  faBriefcase, faCalendarAlt, faCheckCircle, faLaptopCode, faGlobe, faClock, faArrowRight, faCode, faServer, faDatabase, faPalette, faShoppingCart
} from '@fortawesome/free-solid-svg-icons';
import { faReact, faWordpress, faShopify } from '@fortawesome/free-brands-svg-icons';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  hover: { y: -5, boxShadow: '0 15px 30px rgba(214,180,106,0.1)', borderColor: 'rgba(214,180,106,0.4)', transition: { duration: 0.3 } }
};

const Experience = () => {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const timelineRef = useRef(null);
  const projectsRef = useRef(null);
  const remoteRef = useRef(null);
  const ctaRef = useRef(null);

  const heroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const timelineInView = useInView(timelineRef, { once: true, amount: 0.2 });
  const projectsInView = useInView(projectsRef, { once: true, amount: 0.2 });
  const remoteInView = useInView(remoteRef, { once: true, amount: 0.3 });
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.3 });

  const handleNavigation = (path) => navigate(path);

  const responsibilities = [
    "Developed responsive and user-friendly interfaces using React.js, JavaScript, HTML5, CSS3, SCSS, and Bootstrap.",
    "Built and maintained reusable UI components for scalable frontend development.",
    "Created mobile-friendly interfaces using React Native concepts for cross-platform UI.",
    "Developed custom WordPress and Shopify websites for multiple client projects.",
    "Converted Figma, Adobe XD, and PSD designs into pixel-perfect, responsive web pages.",
    "Customized WordPress themes, Shopify templates, sections, and reusable CMS components.",
    "Integrated REST APIs, payment gateways, shipping methods, and plugin-based solutions.",
    "Optimized websites for speed, performance, SEO, accessibility, and cross-browser compatibility.",
    "Collaborated with designers, QA teams, and project managers to deliver high-quality projects.",
    "Handled basic database tasks (MySQL) and supported CC&B operations."
  ];

  const keyProjects = [
    {
      title: 'React.js Frontend Development',
      tech: ['React.js', 'JavaScript ES6+', 'SCSS', 'REST APIs'],
      icon: faReact,
      color: 'from-[#d6b46a] to-[#b8944a]',
      desc: 'Built responsive, reusable UI components and dynamic frontend layouts. Integrated REST APIs for data management and improved UI consistency.'
    },
    {
      title: 'WordPress Website Development',
      tech: ['WordPress', 'PHP', 'ACF', 'Gutenberg', 'Elementor'],
      icon: faWordpress,
      color: 'from-[#e4c47f] to-[#d6b46a]',
      desc: 'Developed custom WordPress pages, templates, and flexible content sections. Converted complex designs into fully responsive layouts.'
    },
    {
      title: 'Shopify Store & Customization',
      tech: ['Shopify', 'Liquid', 'Dawn Theme', 'JavaScript'],
      icon: faShopify,
      color: 'from-[#c9a558] to-[#d6b46a]',
      desc: 'Customized Shopify themes, built custom sections, product templates, and collection layouts. Added custom frontend functionality using Liquid.'
    },
    {
      title: 'WooCommerce & eCommerce Development',
      tech: ['WooCommerce', 'PHP', 'Payment Gateways', 'Shipping APIs'],
      icon: faShoppingCart,
      color: 'from-[#d6b46a] to-[#8f6f2e]',
      desc: 'Developed and customized WooCommerce stores. Implemented custom functionality, integrated payment gateways, and optimized checkout flows.'
    }
  ];

  const remoteCapabilities = [
    { title: 'Global Collaboration', desc: 'Experienced in working with international clients and distributed teams.', icon: faGlobe },
    { title: 'Self-Managed', desc: 'Capable of handling multiple projects simultaneously and adapting quickly.', icon: faClock },
    { title: 'Git Workflows', desc: 'Comfortable with Git-based workflows, task updates, and client feedback.', icon: faLaptopCode }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto pt-4 sm:pt-8 px-3 sm:px-6 lg:px-8">
        
        {/* ================= HERO SECTION ================= */}
        <section ref={heroRef} className="text-center pb-12 sm:pb-16 border-b border-white/5">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            className="inline-block mb-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-[#d6b46a]/30">
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-[#d6b46a]"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-[10px] sm:text-xs font-medium text-[#d6b46a] uppercase tracking-wider">Professional Journey</span>
            </div>
          </motion.div>

          <motion.h1
            initial="hidden" animate={heroInView ? "visible" : "hidden"} variants={fadeInUp}
            className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4"
          >
            Work <span className="bg-gradient-to-r from-[#d6b46a] via-[#e4c47f] to-[#d6b46a] bg-clip-text text-transparent">Experience</span>
          </motion.h1>

          <motion.p
            initial="hidden" animate={heroInView ? "visible" : "hidden"} variants={fadeInUp} transition={{ delay: 0.2 }}
            className="text-xs sm:text-sm md:text-base text-gray-400 max-w-3xl mx-auto px-2"
          >
            Over 6+ years of hands-on experience in frontend development, CMS platforms, and eCommerce solutions. 
            Proven track record of delivering high-quality projects in fast-paced environments.
          </motion.p>
        </section>

        {/* ================= TIMELINE SECTION ================= */}
        <section ref={timelineRef} className="py-12 sm:py-16">
          <motion.div
            initial="hidden" animate={timelineInView ? "visible" : "hidden"} variants={fadeInUp}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-xl sm:text-3xl font-bold mb-2">
              Career <span className="text-[#d6b46a]">Timeline</span>
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto relative">
            {/* Vertical Line */}
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#d6b46a] via-[#e4c47f] to-transparent -translate-x-1/2 hidden sm:block"></div>

            <motion.div
              initial="hidden" animate={timelineInView ? "visible" : "hidden"} variants={staggerContainer}
              className="space-y-6 sm:space-y-8"
            >
              {/* Computan */}
              <motion.div variants={cardVariants} className="relative pl-10 sm:pl-0 sm:flex sm:justify-between sm:items-center w-full group">
                <div className="sm:w-5/12 text-left sm:text-right pr-0 sm:pr-8">
                  <div className="bg-white/[0.03] p-4 sm:p-6 rounded-xl border border-white/10 hover:border-[#d6b46a]/40 transition-colors">
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-1">Frontend Developer</h3>
                    <h4 className="text-[#d6b46a] font-semibold mb-2 text-sm sm:text-base">Computan</h4>
                    <p className="text-gray-400 text-xs sm:text-sm mb-3 flex items-center gap-2 sm:justify-end">
                      <FontAwesomeIcon icon={faCalendarAlt} /> Nov 2018 - Present
                    </p>
                    <p className="text-gray-400 text-xs sm:text-sm leading-relaxed hidden sm:block">
                      Building responsive React.js interfaces, custom WordPress themes, and Shopify/WooCommerce stores.
                    </p>
                  </div>
                </div>

                {/* Center Icon */}
                <div className="absolute left-0 sm:left-1/2 top-4 sm:top-1/2 -translate-x-1/2 sm:-translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#d6b46a] border-4 border-black flex items-center justify-center text-black shadow-[0_0_15px_rgba(214,180,106,0.5)] z-10 shrink-0">
                  <FontAwesomeIcon icon={faBriefcase} className="text-xs sm:text-sm" />
                </div>
                <div className="hidden sm:block sm:w-5/12"></div>
              </motion.div>

              {/* Education 1 */}
              <motion.div variants={cardVariants} className="relative pl-10 sm:pl-0 sm:flex sm:justify-between sm:items-center w-full flex-row-reverse group">
                <div className="sm:w-5/12 text-left pl-0 sm:pl-8">
                  <div className="bg-white/[0.03] p-4 sm:p-6 rounded-xl border border-white/10 hover:border-[#d6b46a]/40 transition-colors">
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-1">BS Software Engineering</h3>
                    <h4 className="text-[#d6b46a] font-semibold mb-2 text-sm sm:text-base">UMT Lahore</h4>
                    <p className="text-gray-400 text-xs sm:text-sm mb-3 flex items-center gap-2">
                      <FontAwesomeIcon icon={faCalendarAlt} /> Graduated 2018
                    </p>
                  </div>
                </div>
                <div className="absolute left-0 sm:left-1/2 top-4 sm:top-1/2 -translate-x-1/2 sm:-translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#d6b46a] border-4 border-black flex items-center justify-center text-black shadow-[0_0_15px_rgba(214,180,106,0.5)] z-10 shrink-0">
                  <FontAwesomeIcon icon={faCode} className="text-xs sm:text-sm" />
                </div>
                <div className="hidden sm:block sm:w-5/12"></div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ================= RESPONSIBILITIES ================= */}
        <section className="py-12 sm:py-16 border-t border-white/5">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-3xl font-bold mb-2">Key <span className="text-[#d6b46a]">Responsibilities</span></h2>
            </div>
            
            <motion.div
              initial="hidden" animate={timelineInView ? "visible" : "hidden"} variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4"
            >
              {responsibilities.map((resp, index) => (
                <motion.div key={index} variants={fadeInUp} className="flex items-start gap-3 bg-white/[0.02] p-3 sm:p-4 rounded-xl border border-white/5">
                  <div className="mt-1 shrink-0">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-[#d6b46a] text-sm" />
                  </div>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{resp}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ================= KEY PROJECTS ================= */}
        <section ref={projectsRef} className="py-12 sm:py-16 border-t border-white/5">
          <motion.div
            initial="hidden" animate={projectsInView ? "visible" : "hidden"} variants={fadeInUp}
            className="text-center mb-8 sm:mb-12"
          >
            <h2 className="text-xl sm:text-3xl font-bold mb-2">Key <span className="text-[#d6b46a]">Projects</span></h2>
          </motion.div>

          <motion.div
            initial="hidden" animate={projectsInView ? "visible" : "hidden"} variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
          >
            {keyProjects.map((proj, index) => (
              <motion.div key={index} variants={cardVariants} whileHover="hover" className="bg-white/[0.03] rounded-xl p-5 sm:p-6 border border-white/10 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-r ${proj.color} flex items-center justify-center text-black shrink-0`}>
                    <FontAwesomeIcon icon={proj.icon} className="text-lg sm:text-xl" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-tight">{proj.title}</h3>
                </div>
                <p className="text-gray-400 text-xs sm:text-sm mb-4 flex-grow leading-relaxed">{proj.desc}</p>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {proj.tech.map((t, i) => (
                    <span key={i} className="text-[9px] sm:text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-gray-300">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ================= REMOTE WORK ================= */}
        <section ref={remoteRef} className="py-12 sm:py-16 border-t border-white/5">
          <motion.div
            initial="hidden" animate={remoteInView ? "visible" : "hidden"} variants={fadeInUp}
            className="text-center mb-8"
          >
            <h2 className="text-xl sm:text-3xl font-bold mb-2">Remote Work <span className="text-[#d6b46a]">Capabilities</span></h2>
          </motion.div>

          <motion.div
            initial="hidden" animate={remoteInView ? "visible" : "hidden"} variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6"
          >
            {remoteCapabilities.map((item, index) => (
              <motion.div key={index} variants={cardVariants} className="bg-white/[0.03] p-5 rounded-xl border border-white/10 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-white/5 flex items-center justify-center text-[#d6b46a] mb-3">
                  <FontAwesomeIcon icon={item.icon} className="text-xl" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-[11px] sm:text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ================= CTA SECTION ================= */}
        <motion.section
          ref={ctaRef} initial="hidden" animate={ctaInView ? "visible" : "hidden"} variants={fadeInUp}
          className="py-12 sm:py-16"
        >
          <div className="bg-gradient-to-r from-[#d6b46a] to-[#b8944a] rounded-2xl p-6 sm:p-12 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-xl sm:text-3xl font-bold text-black mb-3">Ready to leverage my experience?</h2>
              <p className="text-black/80 text-xs sm:text-sm md:text-base mb-6 max-w-xl mx-auto font-medium">
                I am available for freelance and full-time remote opportunities. Let's build something amazing together.
              </p>
              <div className="flex flex-row gap-2 sm:gap-4 justify-center">
                <button
                  onClick={() => handleNavigation('/contact')}
                  className="flex-1 sm:flex-none px-4 py-2.5 sm:px-8 sm:py-3 bg-black text-[#d6b46a] rounded-lg font-bold text-xs sm:text-base hover:bg-gray-900 transition-colors whitespace-nowrap"
                >
                  Contact Me
                </button>
                <button
                  onClick={() => handleNavigation('/projects')}
                  className="flex-1 sm:flex-none px-4 py-2.5 sm:px-8 sm:py-3 bg-transparent border-2 border-black text-black rounded-lg font-bold text-xs sm:text-base hover:bg-black/10 transition-colors whitespace-nowrap"
                >
                  View Projects
                </button>
              </div>
            </div>
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default Experience;