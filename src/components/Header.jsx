// Header Section Component - Glassmorphic Header with Navigation & Dropdowns
import React, { useState, useEffect, useCallback } from 'react';
import { UsersRound } from 'lucide-react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { CourseSearchModal } from './CourseSearchModal.jsx';

const COURSE_CATEGORIES_WITH_ITEMS = [
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    items: [
      'Free Digital Marketing Pathway',
      'LinkedIn Marketing',
      'MAGIC WORDS FOR CONTENT CREATORS (E-BOOK)',
      'AI Integrated Digital Marketing',
      'Meta Ads in 30 Days. Learn Meta Ads Live. Run Them for Real',
    ]
  },
  {
    id: 'high-court-kerala',
    name: 'High Court of Kerala',
    items: [
      'High Court Assistant (HCA) Coaching',
      'High Court Office Attendant Prep',
    ]
  },
  {
    id: 'jee-prep',
    name: 'JEE',
    items: [
      'JEE Main 1-Year Comprehensive Batch',
      'JEE Advanced Fast-Track Crash Course',
    ]
  },
  {
    id: 'kerala-psc',
    name: 'Kerala PSC',
    items: [
      'KERALA PSC FREE COURSE',
      'LDC-2027',
      'English Grammar',
      'Previous Questions',
      'Syllabus',
    ]
  },
  {
    id: 'language-skill',
    name: 'Language Skill',
    items: [
      'Spoken English & Professional Communication',
      'IELTS & OET Exam Preparation',
    ]
  },
  {
    id: 'neet-prep',
    name: 'NEET',
    items: [
      'NEET UG 1-Year Master Batch',
      'NEET 2026 Intensive Crash Course',
      '1-on-1 Physics & Chemistry Mentorship',
    ]
  },
  {
    id: 'school-tuitions',
    name: 'School Tuitions',
    items: [
      'Master Class 12, Master Your Future!',
      'School Tuition - Class 10 ICSE (Abhila)',
      'School tuition - Class 8th CBSE(Antony K.J)',
      'School Tuition - Class IXCBSE - Maths (Rohan)',
      'School Tuitions - Free Study Materials',
      {
        title: 'Batch Tuition',
        items: []
      },
      {
        title: 'One-to-One',
        items: [
          'School Tuition - Class 4 CBSE',
          'School Tuition - Class 10th CBSE(Haifa)',
          'School Tuition - Class 10th ICSE(Aishwarya B. S.)',
          'School Tuition - Class 12 -johnitt Basil Thomas',
          'School Tuition - Class 12 (Economics ) - Ajal Krishna',
          'School Tuition - Class 4 STATE (ZERA THERESA)',
          'School Tuition - Class 4th CBSE sanjay (Eng & Computer)'
        ]
      }
    ]
  },
  {
    id: 'upskill-courses',
    name: 'Upskill courses',
    items: [
      'Full Stack Web Development (React & Node)',
      'Python Programming & AI Basics',
      'Data Analytics & Excel Masterclass',
      'AI-Integrated Data Analytics',
    ]
  }
];

const COURSE_THUMBNAILS = {
  'AI Integrated Digital Marketing': '/images/digital-marketing-preview.webp',
  'AI-Integrated Data Analytics': '/images/digital-growth-symbol.webp',
};

const DEMO_COURSE_IMAGES = [
  '/images/success-banner-1.webp',
  '/images/success-banner-2.webp',
  '/images/success-banner-3.webp',
  '/images/digital-growth-symbol.webp',
];

const COURSE_ROUTES = {
  'School Tuition - Class 4 CBSE': '/courses/school-tuition-class-4-cbse',
  'AI Integrated Digital Marketing': '/courses/ai-integrated-digital-marketing',
  'AI-Integrated Data Analytics': '/courses/ai-integrated-data-analytics',
  'KERALA PSC FREE COURSE': '/courses/kerala-psc-online-coaching',
};

const getCourseRoute = (courseName) => COURSE_ROUTES[courseName] || null;

const COURSE_SEARCH_ITEMS = COURSE_CATEGORIES_WITH_ITEMS.flatMap((category, categoryIndex) => {
  const flatItems = [];
  category.items.forEach(item => {
    if (typeof item === "string") {
      flatItems.push(item);
    } else if (item && typeof item === "object" && Array.isArray(item.items)) {
      item.items.forEach(subItem => {
        if (typeof subItem === "string") flatItems.push(subItem);
      });
    }
  });

  return flatItems.map((name, itemIndex) => ({
    name,
    category: category.name,
    href: getCourseRoute(name),
    image:
      COURSE_THUMBNAILS[name] ||
      DEMO_COURSE_IMAGES[(categoryIndex + itemIndex) % DEMO_COURSE_IMAGES.length],
  }));
});

export const Header = ({ navLinks, onOpenContact, onActionClick, onNavigate, currentPage = 'home', hideOnDeepScroll = false }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCourseSearchOpen, setIsCourseSearchOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'Courses' | 'About Us' | null
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null); // mobile accordion state
  const [openNestedDropdown, setOpenNestedDropdown] = useState(null); // nested accordion state
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [hoveredSubCategory, setHoveredSubCategory] = useState(null);
  const [openThirdLevelDropdown, setOpenThirdLevelDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const closeTimerRef = React.useRef(null);
  const closeCourseSearch = useCallback(() => setIsCourseSearchOpen(false), []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    if (media.addEventListener) media.addEventListener("change", update);
    else media.addListener(update);
    return () => {
      if (media.removeEventListener) media.removeEventListener("change", update);
      else media.removeListener(update);
    };
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);
      
      const isCoursePage = typeof window !== 'undefined' && window.location.pathname.includes('/courses/');
      
      // Hide header if scrolling down past 200px. Show if scrolling up.
      // EXCEPTION: If we are on a course page, hide it permanently past a threshold, even when scrolling up.
      if (isCoursePage && currentScrollY > 200) {
        setIsHidden(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        setOpenDropdown(null);
        setHoveredCategory(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleMouseEnter = (label) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
      setHoveredCategory(null);
    }, 200); // 200ms smooth close delay
  };

  const handleTriggerClick = (label) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  return (
    <>
      
      <header className={`fixed top-0 z-50 w-full bg-white/80 backdrop-blur-lg transition-transform duration-300 ${isHidden ? '-translate-y-full pointer-events-none' : 'translate-y-0'} ${
      isScrolled ? 'shadow-sm' : ''
    }`}>
      <div className="w-full max-w-[1280px] lg:max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between lg:justify-start lg:w-max lg:mx-auto lg:gap-[72px] h-16 sm:h-20">
          
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate('home');
              }}
              className="flex items-center gap-2 group cursor-pointer"
              aria-label="Go to homepage"
            >
              {/* Temporary Christmas logo replacement: swap back to the original <img> below after the season. */}
              {/*
              <img 
                src="/viskool-logo.png" 
                alt="Viskool" 
                className="h-5 sm:h-6 md:h-7 w-auto object-contain hover:opacity-90 transition-opacity"
              />
              */}
              <span className="relative block flex-shrink-0 h-5 sm:h-6 md:h-7 overflow-visible">
                {/* Sizer preserves the exact original logo slot dimensions (prevents navbar layout shift). */}
                <img
                  src="/viskool-logo.png"
                  alt=""
                  aria-hidden="true"
                  className="block h-5 sm:h-6 md:h-7 w-auto object-contain opacity-0 pointer-events-none select-none"
                />
                {/* Inner wrapper is absolutely centered/scaled so the Lottie wordmark matches the original logo width; overflow stays visible so the Santa/sleigh/cap are not cropped. */}
                <span
                  className="absolute left-1/2 top-1/2 aspect-square"
                  style={{ width: "108%", transform: "translate(-50%, -42.5%)" }}
                >
                  <DotLottieReact
                    src="/lottie/viskool-christmas.lottie"
                    autoplay={!prefersReducedMotion}
                    loop={!prefersReducedMotion}
                    style={{ width: "100%", height: "100%" }}
                  />
                </span>
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-9 text-[#222222] whitespace-nowrap">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                const isOpen = openDropdown === link.label;
                const isChildActive = link.items && link.items.some(item => item.href === currentPage);

                return (
                  <div 
                    key={link.label}
                    className="relative py-2"
                    onMouseEnter={() => handleMouseEnter(link.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      type="button"
                      onClick={() => handleTriggerClick(link.label)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleTriggerClick(link.label);
                        }
                      }}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      className={`flex items-center gap-1.5 whitespace-nowrap text-[14px] transition-colors duration-200 cursor-pointer focus:outline-hidden ${isChildActive ? 'text-[#8B1538] font-bold border-b-2 border-[#8B1538] pb-0.5' : 'font-medium text-[#222222] hover:text-[#8B1538] py-1 focus:text-[#8B1538]'}`}
                    >
                      <span>{link.label}</span>
                      <svg 
                        className={`w-3.5 h-3.5 text-[#8B1538] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Courses Mega Dropdown Menu */}
                    {isOpen && link.label === 'Courses' && (
                      <div className="absolute left-0 top-full pt-1.5 z-50 animate-fadeIn">
                        <div className="flex bg-white rounded-xl shadow-2xl border border-gray-100">
                          
                          {/* Left Panel: Categories */}
                          <div className="w-52 bg-[#F7F2F4]/60 border-r border-gray-100 py-1.5 rounded-l-xl">
                            {COURSE_CATEGORIES_WITH_ITEMS.map((cat) => {
                              const isActive = hoveredCategory?.id === cat.id;
                              return (
                                <button
                                  key={cat.id}
                                  type="button"
                                  onMouseEnter={() => setHoveredCategory(cat)}
                                  onClick={() => {
                                    setHoveredCategory(cat);
                                    onActionClick(`Selected Category: ${cat.name}`);
                                  }}
                                  className={`w-full flex items-center justify-between px-4 py-2.5 text-[13.5px] text-left transition-colors duration-150 ${
                                    isActive
                                      ? 'bg-[#EFE2E6] text-[#8B1538] font-bold'
                                      : 'text-gray-700 font-normal hover:bg-gray-100/80 hover:text-[#8B1538]'
                                  }`}
                                >
                                  <span>{cat.name}</span>
                                  <span className={`text-xs ${isActive ? 'text-[#8B1538] font-bold' : 'text-gray-300'}`}>
                                    ›
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Right Panel: Sub-items */}
                          {hoveredCategory && (
                            <div className="relative p-4 pr-6 bg-white min-w-fit animate-fadeIn rounded-r-xl">
                              <div className="space-y-1">
                                {hoveredCategory.items.map((item, idx) => {
                                  const isString = typeof item === 'string';
                                  const itemTitle = isString ? item : item.title;
                                  const isHoveredSub = hoveredSubCategory?.title === itemTitle;

                                  if (!isString) {
                                    return (
                                      <button
                                        key={idx}
                                        onMouseEnter={() => setHoveredSubCategory(item)}
                                        className={`w-full flex items-center justify-between text-[13.5px] font-normal leading-snug transition-colors whitespace-nowrap px-2 py-1.5 -mx-2 rounded-md ${
                                          isHoveredSub ? 'bg-[#EFE2E6] text-[#8B1538] font-semibold' : 'text-gray-700 hover:text-[#8B1538] hover:bg-gray-50'
                                        }`}
                                      >
                                        <span>{itemTitle}</span>
                                        <span className="text-[10px] ml-4 text-[#8B1538]">▶</span>
                                      </button>
                                    );
                                  }

                                  return (
                                    <a
                                      key={idx}
                                      onMouseEnter={() => setHoveredSubCategory(null)}
                                      href={getCourseRoute(itemTitle) || '#courses'}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
                                        setOpenDropdown(null);
                                        setHoveredCategory(null);
                                        setHoveredSubCategory(null);
                                        const itemRoute = getCourseRoute(itemTitle);
                                        if (itemRoute && onNavigate) {
                                          onNavigate(itemRoute.slice(1));
                                          return;
                                        }
                                        onActionClick(`Selected Course: ${itemTitle}`);
                                      }}
                                      className="block text-[13.5px] text-gray-700 hover:text-[#8B1538] font-normal leading-snug transition-colors whitespace-nowrap px-2 py-1.5 -mx-2 rounded-md hover:bg-gray-50"
                                    >
                                      {itemTitle}
                                    </a>
                                  );
                                })}
                              </div>

                              {/* Third Panel for Nested Items */}
                              {hoveredSubCategory && hoveredSubCategory.items && hoveredSubCategory.items.length > 0 && (
                                <div className="absolute top-0 left-full h-full min-h-[250px] animate-fadeIn">
                                  <div className="bg-white min-w-fit h-full border-l border-gray-100 p-4 pr-6 shadow-[10px_0_15px_-3px_rgba(0,0,0,0.05)] rounded-r-xl">
                                    <div className="space-y-1 pr-2 max-h-[350px] overflow-y-auto custom-scrollbar">
                                      {hoveredSubCategory.items.map((subItemTitle, sIdx) => (
                                        <a
                                          key={sIdx}
                                          href={getCourseRoute(subItemTitle) || '#courses'}
                                          onClick={(e) => {
                                            e.preventDefault();
                                            if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
                                            setOpenDropdown(null);
                                            setHoveredCategory(null);
                                            setHoveredSubCategory(null);
                                            const itemRoute = getCourseRoute(subItemTitle);
                                            if (itemRoute && onNavigate) {
                                              onNavigate(itemRoute.slice(1));
                                              return;
                                            }
                                            onActionClick(`Selected Course: ${subItemTitle}`);
                                          }}
                                          className="block text-[13.5px] text-gray-700 hover:text-[#8B1538] font-normal leading-snug transition-colors whitespace-nowrap px-2 py-1.5 -mx-2 rounded-md hover:bg-gray-50"
                                        >
                                          {subItemTitle}
                                        </a>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}

                        </div>
                      </div>
                    )}

                    {/* About Us Simple Dropdown Menu */}
                    {isOpen && link.label === 'About Us' && (
                      <div className="absolute left-0 top-full pt-1.5 z-50 animate-fadeIn">
                        <div className="w-56 bg-white rounded-xl shadow-2xl border border-gray-100 py-2">
                          {link.items?.map((item) => (
                            <a
                              key={item.label}
                              href={item.href}
                              onClick={(e) => {
                                  if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
                                  setOpenDropdown(null);
                                  if (item.href && item.href.startsWith('/')) {
                                    e.preventDefault();
                                    if (onNavigate) {
                                      const route = item.href.substring(1);
                                      onNavigate(route || 'home');
                                    }
                                  }
                                }}
                              className="block px-4 py-2.5 text-[13.5px] text-gray-700 hover:bg-[#F7F2F4] hover:text-[#8B1538] font-medium transition-colors cursor-pointer"
                            >
                              {item.label}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                );
              }

              if (link.isContactTrigger) {
                return (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => onOpenContact('Contact Us')}
                    className="text-[14px] text-[#222222] font-medium whitespace-nowrap hover:text-[#8B1538] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                );
              }

              const isHome = link.label === 'Home';

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    if (isHome) {
                      if (onNavigate) onNavigate('home');
                    } else if (link.href.startsWith('/')) {
                      if (onNavigate) onNavigate(link.href.slice(1));
                    }
                  }}
                  className={`text-[14px] whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    (isHome && currentPage === 'home') || (!isHome && currentPage === link.href)
                      ? 'text-[#8B1538] font-bold border-b-2 border-[#8B1538] pb-0.5'
                      : 'text-[#222222] font-medium hover:text-[#8B1538]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Join Community Button */}
            <button
              onClick={() => onActionClick('Join our WhatsApp Community')}
              aria-label="Join our Community"
              title="Join our Community"
              className="sm:hidden inline-flex items-center justify-center flex-shrink-0 w-10 h-10 rounded-full bg-white border-[1.5px] border-[#15803D] text-[#15803D] hover:bg-[#15803D] hover:text-white transition-colors active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]/40"
            >
              <UsersRound className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
            <button
              onClick={() => onActionClick('Join our WhatsApp Community')}
              className="hidden sm:inline-flex items-center justify-center flex-shrink-0 whitespace-nowrap border-2 border-[#15803D] text-[#15803D] hover:bg-[#15803D] hover:text-white font-bold text-xs sm:text-sm md:text-[15px] px-5 sm:px-6 py-2 sm:py-2.5 rounded-full transition-all duration-200 active:scale-95 shadow-sm"
            >
              Join our Community
            </button>

            {/* Get In Touch Button */}
            <button
              onClick={() => onOpenContact('Get In Touch')}
              className="hidden sm:inline-flex items-center justify-center flex-shrink-0 whitespace-nowrap bg-[#8B1538] hover:bg-[#73152C] text-white font-bold text-xs sm:text-sm md:text-[15px] px-6 sm:px-7 py-2 sm:py-2.5 rounded-full transition-all duration-200 hover:shadow-md active:scale-95"
            >
              Get In Touch
              <span className="ml-1.5 font-bold">›</span>
            </button>

            {/* Search Courses */}
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsCourseSearchOpen(true);
              }}
              aria-label="Search courses"
              title="Search courses"
              className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border-[1.5px] border-[#8B1538] text-[#8B1538] hover:bg-[#FDF6F8] transition-colors flex-shrink-0"
            >
              <svg className="w-[18px] h-[18px] sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35m1.6-5.15a6.75 6.75 0 11-13.5 0 6.75 6.75 0 0113.5 0z" />
              </svg>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-gray-700 hover:text-[#8B1538] hover:bg-gray-100 transition-colors"
              aria-label="Toggle mobile menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-[90] transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 h-screen w-[80%] max-w-sm bg-white z-[100] shadow-2xl overflow-y-auto flex flex-col p-6 transform transition-transform duration-300">
            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close menu"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
            >
              ✕
            </button>
            {navLinks.map((link) => (
            <div key={link.label}>
              {link.hasDropdown ? (
                <div className="py-2">
                  <button
                    type="button"
                    onClick={() => setOpenMobileDropdown(openMobileDropdown === link.label ? null : link.label)}
                    className={`w-full flex items-center justify-between py-2 text-base font-medium ${openMobileDropdown === link.label ? 'text-[#8B1538]' : 'text-gray-800'}`}
                  >
                    <span>{link.label}</span>
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${openMobileDropdown === link.label ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openMobileDropdown === link.label && (
                    <div className="mt-1 pl-3 space-y-1.5 border-l-2 border-[#8B1538]/20">
                      {link.label === 'Courses'
                        ? COURSE_CATEGORIES_WITH_ITEMS.map((cat) => (
                            <div key={cat.id} className="py-0.5">
                              <button
                                type="button"
                                onClick={() => setOpenNestedDropdown(openNestedDropdown === cat.id ? null : cat.id)}
                                className="w-full flex items-center justify-between text-sm text-gray-700 hover:text-[#8B1538] py-1"
                              >
                                <span>{cat.name}</span>
                                <svg
                                  className={`w-3.5 h-3.5 transition-transform duration-200 ${openNestedDropdown === cat.id ? 'rotate-180' : ''}`}
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  viewBox="0 0 24 24"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                              </button>
                              {openNestedDropdown === cat.id && (
                                <div className="mt-1 pl-3 space-y-1 border-l-2 border-[#8B1538]/20">
                                  {cat.items.map((item, idx) => (
                                    <button
                                      key={idx}
                                      type="button"
                                      onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        const itemRoute = getCourseRoute(item);
                                        if (itemRoute && onNavigate) {
                                          onNavigate(itemRoute.slice(1));
                                          return;
                                        }
                                        onActionClick(`Selected Course: ${item}`);
                                      }}
                                      className="block w-full text-left text-xs text-gray-600 hover:text-[#8B1538] py-1"
                                    >
                                      {item}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))
                        : link.items?.map((subItem) => (
                            <a
                              key={subItem.label}
                              href={subItem.href}
                              onClick={(e) => {
                                setIsMobileMenuOpen(false);
                                if (subItem.href && subItem.href.startsWith('/')) {
                                  e.preventDefault();
                                  if (onNavigate) {
                                    const route = subItem.href.substring(1);
                                    onNavigate(route || 'home');
                                  }
                                }
                              }}
                              className="block text-sm text-gray-700 hover:text-[#8B1538] py-1"
                            >
                              {subItem.label}
                            </a>
                          ))}
                    </div>
                  )}
                </div>
              ) : link.isContactTrigger ? (
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenContact('Contact Us');
                  }}
                  className="block w-full text-left py-2 text-base font-medium text-gray-800 hover:text-[#8B1538]"
                >
                  {link.label}
                </button>
              ) : (
                <a
                  href={link.href}
                  onClick={(e) => {
                    if (link.href.startsWith('/')) {
                      e.preventDefault();
                      setIsMobileMenuOpen(false);
                      if (onNavigate) onNavigate(link.href.slice(1));
                    } else {
                      setIsMobileMenuOpen(false);
                    }
                  }}
                  className={`block py-2 text-base font-medium ${
                    (link.label === 'Home' && currentPage === 'home') || (link.href && link.href !== '#' && link.href === currentPage) ? 'text-[#8B1538] font-bold' : 'text-gray-800'
                  }`}
                >
                  {link.label}
                </a>
              )}
            </div>
          ))}
          <div className="pt-2 border-t border-gray-100 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenContact('Get In Touch (Mobile)');
              }}
              className="w-full flex items-center justify-center bg-[#8B1538] text-white py-2.5 rounded-full font-semibold text-sm shadow-md"
            >
              Get In Touch ›
            </button>
          </div>
        </div>
        </>
      )}

      <CourseSearchModal
        isOpen={isCourseSearchOpen}
        onClose={closeCourseSearch}
        courses={COURSE_SEARCH_ITEMS}
        onSelectCourse={(course) => {
          if (course.href && onNavigate) {
            onNavigate(course.href.slice(1));
          } else {
            onActionClick(`Selected Course: ${course.name}`);
          }
        }}
      />
    </header>
    </>
  );
};





