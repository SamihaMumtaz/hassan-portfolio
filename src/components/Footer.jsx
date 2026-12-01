import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faEnvelope, faPhone, faMapMarkerAlt, faArrowUp, 
  faAngleRight, faCode, faGlobe, faShoppingCart, faMobileAlt, faServer, faBolt
} from '@fortawesome/free-solid-svg-icons';
import { 
  faLinkedin, faWhatsapp, faGithub 
} from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Experience', path: '/experience' },
    { name: 'Contact', path: '/contact' },
  ];

  // Har service ke sath alag icon
  const services = [
    { name: 'React.js Development', icon: faCode },
    { name: 'WordPress Development', icon: faGlobe },
    { name: 'Shopify & eCommerce', icon: faShoppingCart },
    { name: 'UI/UX to Code', icon: faMobileAlt },
    { name: 'API Integration', icon: faServer },
    { name: 'Website Optimization', icon: faBolt },
  ];

  const socialLinks = [
    { icon: faLinkedin, url: 'https://www.linkedin.com/in/hassan-durrani-b3812416a/', name: 'LinkedIn' },
    { icon: faWhatsapp, url: 'https://wa.me/923064282663', name: 'WhatsApp' },
    { icon: faGithub, url: 'https://github.com/HassanDurrani', name: 'GitHub' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-[#d6b46a]/20 pt-16 pb-8 relative overflow-hidden text-white">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#d6b46a]/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 
          Grid Setup: 
          < 991px: 2 columns 
          >= 991px: 4 columns (exact desktop layout for 991px & 1020px)
        */}
        <div className="grid grid-cols-2 min-[991px]:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-8 min-[991px]:gap-6 lg:gap-8 mb-12">
          
          {/* 1. Brand & About */}
          <div className="flex flex-col gap-4 col-span-2 min-[991px]:col-span-1">
            <Link to="/" className="inline-block w-fit">
              <div className="flex flex-col leading-tight">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  HASSAN <span className="text-[#d6b46a]">DURRANI</span>
                </span>
                <span className="text-[10px] sm:text-xs font-medium text-gray-500 tracking-[0.2em] uppercase mt-1">
                  Full Stack Developer
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mt-2 min-[991px]:pr-4">
              Building responsive, scalable, and user-friendly web interfaces with 6+ years of experience. I convert designs into pixel-perfect websites.
            </p>
            <div className="flex gap-3 mt-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#d6b46a] hover:border-[#d6b46a]/50 hover:bg-[#d6b46a]/10 transition-all duration-300"
                >
                  <FontAwesomeIcon icon={social.icon} className="text-sm sm:text-base" />
                </a>
              ))}
            </div>
          </div>

          {/* 2. Quick Links */}
          <div className="col-span-1 min-[991px]:col-span-1">
            <h3 className="text-xs sm:text-base font-bold text-white mb-3 sm:mb-6 uppercase tracking-wider">
              Quick <span className="text-[#d6b46a]">Links</span>
            </h3>
            <ul className="flex flex-col gap-2.5 sm:gap-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path}
                    className="text-gray-400 text-[11px] sm:text-sm hover:text-[#d6b46a] transition-colors flex items-center gap-2 group w-fit"
                  >
                    {/* Different Icon: faAngleRight */}
                    <FontAwesomeIcon icon={faAngleRight} className="text-[#d6b46a]/70 text-xs group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Services (With unique icons) */}
          <div className="col-span-1 min-[991px]:col-span-1">
            <h3 className="text-xs sm:text-base font-bold text-white mb-3 sm:mb-6 uppercase tracking-wider">
              My <span className="text-[#d6b46a]">Services</span>
            </h3>
            <ul className="flex flex-col gap-2.5 sm:gap-3">
              {services.map((service, index) => (
                <li key={index} className="text-gray-400 text-[11px] sm:text-sm flex items-start gap-2 leading-tight">
                  <FontAwesomeIcon icon={service.icon} className="text-[#d6b46a] mt-[3px] text-[10px] sm:text-xs shrink-0" />
                  <span>{service.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Contact Info */}
          <div className="col-span-2 min-[991px]:col-span-1 mt-4 min-[991px]:mt-0">
            <h3 className="text-xs sm:text-base font-bold text-white mb-3 sm:mb-6 uppercase tracking-wider">
              Get In <span className="text-[#d6b46a]">Touch</span>
            </h3>
            <ul className="flex flex-col gap-3 sm:gap-4">
              
              <li className="flex items-center gap-2.5 sm:gap-3">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/5 flex items-center justify-center text-[#d6b46a] shrink-0">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="text-[10px] sm:text-xs" />
                </div>
                <div>
                  <p className="text-[9px] text-gray-500 uppercase tracking-wider mb-0.5">Location</p>
                  <p className="text-[11px] sm:text-sm text-gray-300">Lahore, Pakistan</p>
                </div>
              </li>
              
              <li className="flex items-center gap-2.5 sm:gap-3">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/5 flex items-center justify-center text-[#d6b46a] shrink-0">
                  <FontAwesomeIcon icon={faEnvelope} className="text-[10px] sm:text-xs" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] text-gray-500 uppercase tracking-wider mb-0.5">Email</p>
                  {/* Email scale down slightly on 991px to fit in one line */}
                  <a href="mailto:Hassankhandurrani0@gmail.com" className="text-[10px] sm:text-xs min-[991px]:text-[11px] lg:text-sm text-gray-300 hover:text-[#d6b46a] transition-colors whitespace-nowrap block">
                    Hassankhandurrani0@gmail.com
                  </a>
                </div>
              </li>
              
              <li className="flex items-center gap-2.5 sm:gap-3">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/5 flex items-center justify-center text-[#d6b46a] shrink-0">
                  <FontAwesomeIcon icon={faPhone} className="text-[10px] sm:text-xs" />
                </div>
                <div>
                  <p className="text-[9px] text-gray-500 uppercase tracking-wider mb-0.5">Phone</p>
                  <a href="tel:+923064282663" className="text-[11px] sm:text-sm text-gray-300 hover:text-[#d6b46a] transition-colors">
                    +92 306 4282663
                  </a>
                </div>
              </li>

            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-[10px] sm:text-xs text-center sm:text-left">
            © {currentYear} <span className="text-[#d6b46a] font-medium">Hassan Durrani</span>. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4">
            <p className="text-gray-500 text-[10px] sm:text-xs">
              Designed & Built with <span className="text-[#d6b46a]">❤</span>
            </p>
            <button 
              onClick={scrollToTop}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#d6b46a] hover:bg-[#d6b46a] hover:text-black transition-all duration-300"
              aria-label="Back to top"
            >
              <FontAwesomeIcon icon={faArrowUp} className="text-[10px] sm:text-xs" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;