import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPhone, faEnvelope, faMapMarkerAlt, faPaperPlane, faCheckCircle, faSpinner
} from '@fortawesome/free-solid-svg-icons';
import {
  faLinkedin, faWhatsapp, faGithub
} from '@fortawesome/free-brands-svg-icons';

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
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

const Contact = () => {
  const heroRef = useRef(null);
  const formRef = useRef(null);
  const infoRef = useRef(null);

  const heroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const formInView = useInView(formRef, { once: true, amount: 0.2 });
  const infoInView = useInView(infoRef, { once: true, amount: 0.3 });

  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: faPhone,
      title: 'Phone',
      value: '+92 306 4282663',
      link: 'tel:+923064282663',
      color: 'from-[#d6b46a] to-[#b8944a]'
    },
    {
      icon: faEnvelope,
      title: 'Email',
      value: 'Hassankhandurrani0@gmail.com',
      link: 'mailto:Hassankhandurrani0@gmail.com',
      color: 'from-[#e4c47f] to-[#d6b46a]'
    },
    {
      icon: faMapMarkerAlt,
      title: 'Location',
      value: 'Lahore, Pakistan',
      link: 'https://maps.google.com/?q=Lahore,Pakistan',
      color: 'from-[#c9a558] to-[#d6b46a]'
    }
  ];

  const socialLinks = [
    { icon: faLinkedin, link: 'https://www.linkedin.com/in/hassan-durrani-b3812416a/', name: 'LinkedIn' },
    { icon: faWhatsapp, link: 'https://wa.me/923064282663', name: 'WhatsApp' },
    { icon: faGithub, link: 'https://github.com/HassanDurrani', name: 'GitHub' }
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
              <span className="text-[10px] sm:text-xs font-medium text-[#d6b46a] uppercase tracking-wider">Get In Touch</span>
            </div>
          </motion.div>

          <motion.h1
            initial="hidden" animate={heroInView ? "visible" : "hidden"} variants={fadeInUp}
            className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4"
          >
            Contact <span className="bg-gradient-to-r from-[#d6b46a] via-[#e4c47f] to-[#d6b46a] bg-clip-text text-transparent">Me</span>
          </motion.h1>

          <motion.p
            initial="hidden" animate={heroInView ? "visible" : "hidden"} variants={fadeInUp} transition={{ delay: 0.2 }}
            className="text-xs sm:text-sm md:text-base text-gray-400 max-w-2xl mx-auto px-2"
          >
            Have a project in mind or want to collaborate? Feel free to reach out.
          </motion.p>
        </section>

        {/* ================= MAIN CONTENT (Form & Info) ================= */}
        {/* Yahan 'min-[991px]:grid-cols-2' laga diya hai taake 991px+ par desktop layout aaye */}
        <div className="py-10 sm:py-16 grid grid-cols-1 min-[991px]:grid-cols-2 gap-6 sm:gap-8 min-[991px]:gap-12">

          {/* LEFT: Contact Information */}
          <motion.div
            ref={infoRef}
            initial="hidden" animate={infoInView ? "visible" : "hidden"} variants={staggerContainer}
            className="space-y-6"
          >
            <motion.h2 variants={fadeInUp} className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
              Let's <span className="text-[#d6b46a]">Connect</span>
            </motion.h2>

            {/* Contact Info Cards - Ab hamesha 1 column (column format) mein rahenge */}
            <div className="grid grid-cols-1 gap-3 sm:gap-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  variants={cardVariants}
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-white/[0.03] p-3 sm:p-4 rounded-xl border border-white/10 hover:border-[#d6b46a]/50 transition-colors group w-full"
                >
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br ${info.color} flex items-center justify-center text-black text-lg sm:text-xl shrink-0 group-hover:scale-110 transition-transform`}>
                    <FontAwesomeIcon icon={info.icon} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-gray-400 text-[10px] sm:text-xs mb-0.5 sm:mb-1">{info.title}</p>
                    {/* 'truncate' hata diya hai taake poora email address show ho, agar jagah kam ho toh wrap ho jaye */}
                    <p className="text-xs sm:text-sm font-semibold text-white break-all">
                      {info.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <motion.div variants={fadeInUp} className="pt-4 sm:pt-6">
              <h3 className="text-xs sm:text-sm font-semibold text-gray-400 mb-3 sm:mb-4 uppercase tracking-wider">Follow Me</h3>
              <div className="flex gap-2 sm:gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-[#d6b46a] hover:border-[#d6b46a]/50 hover:bg-[#d6b46a]/10 transition-all duration-300"
                    aria-label={social.name}
                  >
                    <FontAwesomeIcon icon={social.icon} className="text-base sm:text-lg" />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: Contact Form */}
          <motion.div
            ref={formRef}
            initial="hidden" animate={formInView ? "visible" : "hidden"} variants={fadeInUp}
            className="bg-white/[0.03] rounded-2xl p-4 sm:p-8 border border-white/10"
          >
            <h2 className="text-lg sm:text-2xl font-bold mb-4 sm:mb-6">Send a <span className="text-[#d6b46a]">Message</span></h2>

            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-400 mb-1 sm:mb-1.5">Your Name</label>
                  <input
                    type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe"
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#d6b46a] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-medium text-gray-400 mb-1 sm:mb-1.5">Your Email</label>
                  <input
                    type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com"
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#d6b46a] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-400 mb-1 sm:mb-1.5">Subject</label>
                <input
                  type="text" name="subject" value={formData.subject} onChange={handleChange} required placeholder="Project Inquiry"
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#d6b46a] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] sm:text-xs font-medium text-gray-400 mb-1 sm:mb-1.5">Message</label>
                <textarea
                  name="message" value={formData.message} onChange={handleChange} required rows="4" placeholder="Tell me about your project..."
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#d6b46a] transition-colors resize-none"
                ></textarea>
              </div>

              <button
                type="submit" disabled={status === 'submitting' || status === 'success'}
                className={`w-full flex items-center justify-center gap-2 py-2.5 sm:py-3 rounded-lg font-bold text-xs sm:text-sm transition-all duration-300 ${status === 'success' ? 'bg-green-500 text-white' : 'bg-[#d6b46a] hover:bg-[#e4c47f] text-black'
                  }`}
              >
                {status === 'idle' && (<><FontAwesomeIcon icon={faPaperPlane} /> Send Message</>)}
                {status === 'submitting' && (<><FontAwesomeIcon icon={faSpinner} spin /> Sending...</>)}
                {status === 'success' && (<><FontAwesomeIcon icon={faCheckCircle} /> Message Sent!</>)}
              </button>
            </form>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default Contact;