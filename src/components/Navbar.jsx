import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faWhatsapp } from '@fortawesome/free-brands-svg-icons';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mounted, setMounted] = useState(false);
  const location = useLocation();

  const socialLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/hassan-durrani-b3812416a/', icon: faLinkedin },
    { name: 'WhatsApp', url: 'https://wa.me/923064282663', icon: faWhatsapp },
    { name: 'Email', url: 'mailto:Hassankhandurrani0@gmail.com', icon: faEnvelope },
  ];

  const navItems = [
    { id: 'home', label: 'Home', path: '/', end: true },
    { id: 'about', label: 'About', path: '/about' },
    { id: 'skills', label: 'Skills', path: '/skills' },
    { id: 'projects', label: 'Projects', path: '/projects' },
    { id: 'contact', label: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleSocialClick = (url, e) => {
    if (url.startsWith('mailto:')) return;
    e.preventDefault();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const isActiveLink = (path, end = false) => {
    if (end) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  if (!mounted) return null;

  return (
    <>
      <nav
        className={`
          fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${isScrolled
            ? 'bg-black/90 backdrop-blur-xl border-b border-[#d6b46a]/25 shadow-lg shadow-black/50 py-2 sm:py-3'
            : 'bg-black py-3 sm:py-4 border-b border-white/10'
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2">

            {/* Logo / Name */}
            <NavLink
              to="/"
              className="flex-shrink-0 min-w-0 transition-transform duration-200 hover:scale-[1.02]"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="flex flex-col leading-tight min-w-0">
                <span className="text-sm xs:text-base sm:text-lg md:text-xl font-extrabold tracking-tight text-white truncate">
                  HASSAN <span className="text-[#d6b46a]">DURRANI</span>
                </span>
                <span className="text-[8px] xs:text-[9px] sm:text-[10px] md:text-[11px] font-medium text-gray-400 tracking-[0.15em] sm:tracking-[0.2em] uppercase truncate">
                  Full Stack Developer
                </span>
              </div>
            </NavLink>

            {/* Desktop Nav (991px and up, centered) */}
            <div className="hidden min-[991px]:flex absolute left-1/2 transform -translate-x-1/2">
              <div className="flex items-center gap-0.5 min-[1100px]:gap-1">
                {navItems.map((item) => (
                  <div key={item.id} className="relative group">
                    <NavLink
                      to={item.path}
                      end={item.end}
                      className={({ isActive }) => `
                        px-2 min-[1100px]:px-3 2xl:px-4 py-2 font-medium 
                        text-[11px] min-[1100px]:text-xs 2xl:text-sm 
                        transition-all duration-200 block relative tracking-wide uppercase
                        ${isActive ? 'text-[#d6b46a]' : 'text-gray-300 hover:text-[#d6b46a]'}
                      `}
                    >
                      {item.label}
                    </NavLink>
                    <NavLink
                      to={item.path}
                      end={item.end}
                      className={({ isActive }) => `
                        absolute bottom-0 left-1/2 transform -translate-x-1/2 
                        h-0.5 bg-[#d6b46a] rounded-full transition-all duration-300
                        ${isActive ? 'w-5 min-[1100px]:w-6 2xl:w-8 opacity-100' : 'w-0 opacity-0 group-hover:w-5 group-hover:opacity-60'}
                      `}
                    >
                      <span></span>
                    </NavLink>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop Social Icons (991px and up) */}
            <div className="hidden min-[991px]:flex items-center gap-2 xl:gap-3 flex-shrink-0">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  onClick={(e) => handleSocialClick(social.url, e)}
                  className="
                    w-8 h-8 2xl:w-9 2xl:h-9 rounded-full flex items-center justify-center 
                    transition-all duration-200 border border-white/15
                    text-gray-300 hover:text-[#d6b46a] 
                    hover:border-[#d6b46a]/60 hover:bg-[#d6b46a]/10
                    flex-shrink-0
                  "
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FontAwesomeIcon icon={social.icon} className="text-xs 2xl:text-sm" />
                </a>
              ))}
            </div>

            {/* Mobile / Tablet Hamburger (< 991px) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-[991px]:hidden flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl 
                flex items-center justify-center 
                transition-all duration-300 hover:scale-105 active:scale-95
                bg-white/5 border border-white/15
                hover:border-[#d6b46a]/60 hover:bg-[#d6b46a]/10
                cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d6b46a" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d6b46a" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div className={`transition-all duration-300 ${isScrolled ? 'h-14 sm:h-16' : 'h-16 sm:h-20'}`}></div>

      {/* Mobile Sidebar Overlay (< 991px) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 min-[991px]:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Sidebar (< 991px) */}
      <aside
        className={`
          fixed top-0 right-0 z-50 min-[991px]:hidden
          h-[100dvh] w-[85vw] max-w-[340px] xs:max-w-[360px]
          bg-black border-l border-[#d6b46a]/25
          shadow-2xl shadow-black/80
          flex flex-col
          transition-transform duration-300 ease-out
          ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
        aria-hidden={!mobileMenuOpen}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/10 flex-shrink-0">
          <div className="flex flex-col leading-tight min-w-0">
            <span className="text-sm sm:text-base font-extrabold tracking-tight text-white truncate">
              HASSAN <span className="text-[#d6b46a]">DURRANI</span>
            </span>
            <span className="text-[9px] sm:text-[10px] font-medium text-gray-400 tracking-[0.15em] uppercase truncate">
              Full Stack Developer
            </span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center
              bg-white/5 border border-white/15 hover:border-[#d6b46a]/60 hover:bg-[#d6b46a]/10
              transition-all duration-200 cursor-pointer"
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d6b46a" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-5 py-4 sm:py-5">
          <div className="space-y-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => `
                  flex items-center justify-between px-4 py-3 rounded-xl 
                  text-sm font-semibold tracking-wide uppercase
                  transition-all duration-200 border
                  ${isActive
                    ? 'text-[#d6b46a] bg-[#d6b46a]/10 border-[#d6b46a]/40'
                    : 'text-gray-200 hover:text-[#d6b46a] hover:bg-white/5 border-transparent'
                  }
                `}
              >
                <span>{item.label}</span>
                {isActiveLink(item.path, item.end) && (
                  <span className="w-2 h-2 rounded-full bg-[#d6b46a] animate-pulse flex-shrink-0"></span>
                )}
              </NavLink>
            ))}
          </div>

          {/* Contact Quick Info */}
          <div className="mt-5 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-center">
            <p className="text-[11px] text-gray-400 mb-1">Available for freelance & remote work</p>
            <a
              href="tel:+923064282663"
              className="text-sm font-semibold text-[#d6b46a] hover:text-[#e4c47f] transition-colors"
            >
              +92 306 4282663
            </a>
          </div>
        </div>

        {/* Sidebar Footer — Social Icons */}
        <div className="flex-shrink-0 px-4 sm:px-5 py-4 border-t border-white/10 bg-black">
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-3 text-center">
            Connect
          </p>
          <div className="flex justify-center flex-wrap gap-2.5 sm:gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                onClick={(e) => {
                  handleSocialClick(social.url, e);
                  setMobileMenuOpen(false);
                }}
                className="
                  w-11 h-11 rounded-full flex items-center justify-center 
                  transition-all duration-200 border border-white/15
                  text-gray-300 hover:text-[#d6b46a] 
                  hover:border-[#d6b46a]/60 hover:bg-[#d6b46a]/10
                "
                aria-label={social.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={social.icon} className="text-base" />
              </a>
            ))}
          </div>
        </div>
      </aside>

      {/* Back to top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 
            w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center z-40 
            transition-all duration-300 hover:scale-110 active:scale-95
            bg-[#d6b46a] text-black hover:bg-[#e4c47f] 
            shadow-lg shadow-[#d6b46a]/30 cursor-pointer"
          aria-label="Back to top"
        >
          <FontAwesomeIcon icon={faArrowUp} className="text-sm sm:text-base" />
        </button>
      )}
    </>
  );
};

export default Navbar;