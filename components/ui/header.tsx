'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './logo';

// Custom Icons with smoother designs
const ChevronDownIcon = ({ size = 16, className = '' }: { size?: number; className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={`transition-transform duration-200 ${className}`}
  >
    <path d="m6 9 6 6 6-6"/>
  </svg>
);

const MenuIcon = () => (
  <svg 
    width={24} 
    height={24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className="transition-transform duration-300"
  >
    <path d="M3 12h18M3 6h18M3 18h18"/>
  </svg>
);

const XIcon = () => (
  <svg 
    width={20} 
    height={20} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18M6 6l12 12"/>
  </svg>
);

const GlobeIcon = () => (
  <svg 
    width={18} 
    height={18} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10"/>
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

const ArrowRightIcon = ({ size = 14 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

const SparkleIcon = () => (
  <svg 
    width={16} 
    height={16} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
  </svg>
);

// Types
interface MenuItem {
  label: string;
  href: string;
  badge?: string;
  description?: string;
}

interface MenuColumn {
  title: string;
  items: MenuItem[];
  icon?: React.ReactNode;
}

// Platform mega menu data with descriptions
const platformColumns: MenuColumn[] = [
  {
    title: "Operations",
    icon: <SparkleIcon />,
    items: [
      { label: "PMS", href: "/platform/pms", description: "Complete property management" },
      { label: "Payments", href: "/platform/payments", description: "Secure payment processing" },
    ]
  },
  {
    title: "Distribution",
    icon: <SparkleIcon />,
    items: [
      { label: "Channel Manager", href: "/platform/channel-manager", description: "Connect to 500+ channels" },
      { label: "Booking Engine", href: "/platform/booking-engine", description: "Direct bookings engine", badge: "New" },
      { label: "Distribution Partners", href: "/platform/partners", description: "Global partnerships" },
    ]
  },
  {
    title: "Guest Experience",
    icon: <SparkleIcon />,
    items: [
      { label: "Guest Communication", href: "/platform/guest-comms", description: "Automated messaging" },
      { label: "Digital Check-in", href: "/platform/digital-checkin", description: "Contactless arrival" },
    ]
  },
  {
    title: "Revenue Marketing",
    icon: <SparkleIcon />,
    items: [
      { label: "Revenue Intelligence", href: "/platform/revenue-intelligence", description: "AI-powered insights" },
      { label: "Guest Marketing CRM", href: "/platform/crm", description: "Loyalty & retention" },
      { label: "Digital Marketing", href: "/platform/digital-marketing", description: "Targeted campaigns" },
      { label: "Websites", href: "/platform/websites", description: "Convert-optimized sites" },
    ]
  }
];

const resourcesItems: MenuItem[] = [
  { label: "Blog", href: "/blog", badge: "Trending" },
  { label: "Webinars", href: "/webinars" },
  { label: "Guides", href: "/guides" },
  { label: "Case Studies", href: "/case-studies" },
];

const solutionsItems: MenuItem[] = [
  { label: "Independent Hotels", href: "/solutions/independent" },
  { label: "Hotel Groups", href: "/solutions/groups", badge: "Popular" },
  { label: "Boutique Hotels", href: "/solutions/boutique" },
  { label: "Vacation Rentals", href: "/solutions/vacation-rentals" },
];

const companyItems: MenuItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers", badge: "We're hiring" },
  { label: "Contact", href: "/contact" },
  { label: "Partners", href: "/partners" },
];

// Desktop Mega Dropdown with improved UI
const PlatformMegaDropdown = ({ onBlueSection = false }: { onBlueSection?: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredColumn, setHoveredColumn] = useState<number | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
      setHoveredColumn(null);
    }, 150);
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`group flex items-center gap-1.5 px-4 py-2.5 text-[15px] font-medium transition-all duration-200 relative ${
          onBlueSection ? 'text-white hover:text-blue-100' : 'text-gray-700 hover:text-gray-900'
        }`}
      >
        Platform
        <ChevronDownIcon className={`group-hover:rotate-180 ${isOpen ? 'rotate-180' : ''}`} />
        <span className={`absolute bottom-0 left-4 right-4 h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
          onBlueSection ? 'bg-white' : 'bg-gradient-to-r from-blue-500 to-purple-500'
        }`} />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full mt-1 z-50 w-[90vw] max-w-[900px]">
          <div className="bg-white backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 overflow-hidden animate-fadeIn">
            <div className="p-8 max-h-[calc(100vh-140px)] overflow-y-auto">
              {/* Header */}
              <div className="mb-8">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                      Complete Hotel Platform
                    </h3>
                    <p className="text-gray-600 mt-2 max-w-2xl">
                      Everything you need to manage, grow, and delight guests in one unified platform.
                    </p>
                  </div>
                  <Link 
                    href="/platform"
                    className="group flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm"
                  >
                    View all features
                    <ArrowRightIcon size={12} />
                  </Link>
                </div>
              </div>

              {/* Grid with hover effects */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {platformColumns.map((column, colIndex) => (
                  <div 
                    key={colIndex}
                    className={`p-4 rounded-xl transition-all duration-300 ${
                      hoveredColumn === colIndex 
                        ? 'bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100' 
                        : 'hover:bg-gray-50'
                    }`}
                    onMouseEnter={() => setHoveredColumn(colIndex)}
                    onMouseLeave={() => setHoveredColumn(null)}
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <div className="text-blue-500">
                        {column.icon}
                      </div>
                      <h4 className="font-semibold text-gray-900">{column.title}</h4>
                    </div>
                    <ul className="space-y-3">
                      {column.items.map((item, itemIndex) => (
                        <li key={itemIndex}>
                          <Link
                            href={item.href}
                            className="group block"
                          >
                            <div className="flex items-start justify-between">
                              <span className="text-gray-700 group-hover:text-blue-600 transition-colors">
                                {item.label}
                              </span>
                              {item.badge && (
                                <span className="text-xs bg-gradient-to-r from-green-100 to-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            {item.description && (
                              <p className="text-sm text-gray-500 mt-1 group-hover:text-gray-600">
                                {item.description}
                              </p>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Simple Dropdown Component - Opens below the trigger
const SimpleDropdown = ({ 
  label, 
  items,
  width = "w-48",
  onBlueSection = false
}: { 
  label: string; 
  items: MenuItem[];
  width?: string;
  onBlueSection?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 150);
  };

  const handleFocus = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleBlur = (e: React.FocusEvent) => {
    // Only close if focus moves outside the container
    if (!containerRef.current?.contains(e.relatedTarget as Node)) {
      timeoutRef.current = setTimeout(() => setIsOpen(false), 100);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={`group flex items-center gap-1.5 px-4 py-2.5 text-[15px] font-medium transition-all duration-200 relative ${
          onBlueSection ? 'text-white hover:text-blue-100' : 'text-gray-700 hover:text-gray-900'
        }`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {label}
        <ChevronDownIcon className={`${isOpen ? 'rotate-180' : ''}`} size={12} />
        <span className={`absolute bottom-0 left-4 right-4 h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
          onBlueSection ? 'bg-white' : 'bg-gradient-to-r from-blue-500 to-purple-500'
        }`} />
      </button>

      {isOpen && (
        <div 
          className={`absolute left-0 top-full mt-1 ${width} bg-white backdrop-blur-xl rounded-xl shadow-xl border border-gray-200/50 py-3 z-50 animate-fadeIn`}
          role="menu"
        >
          {items.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="group flex items-center justify-between px-4 py-2.5 text-gray-700 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-200"
              role="menuitem"
              onFocus={handleFocus}
              onBlur={handleBlur}
            >
              <span>{item.label}</span>
              {item.badge && (
                <span className="text-xs bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

// Mobile Menu Component
const MobileMenu = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const pathname = usePathname();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Menu Panel */}
      <div className="absolute inset-y-0 right-0 w-full bg-white shadow-2xl transform transition-transform duration-300 ease-out">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <Logo />
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Close menu"
            >
              <XIcon />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden py-6">
            <nav className="space-y-1 px-4">
              <div className="mb-8">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  Platform
                </h3>
                {platformColumns.map((column, colIndex) => (
                  <div key={colIndex} className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-2">{column.title}</h4>
                    <div className="space-y-1">
                      {column.items.map((item, itemIndex) => (
                        <Link
                          key={itemIndex}
                          href={item.href}
                          className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg transition-colors ${
                            pathname === item.href
                              ? 'bg-blue-50 text-blue-600'
                              : 'hover:bg-gray-50 text-gray-700'
                          }`}
                          onClick={onClose}
                        >
                          <span className="flex-1 min-w-0 text-sm">{item.label}</span>
                          {item.badge && (
                            <span className="shrink-0 text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full whitespace-nowrap">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-6">
                <Link
                  href="/pricing"
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                    pathname === '/pricing'
                      ? 'bg-blue-50 text-blue-600'
                      : 'hover:bg-gray-50 text-gray-700'
                  }`}
                  onClick={onClose}
                >
                  <span className="text-sm">Pricing</span>
                </Link>

                <div className="py-3">
                  <h4 className="font-semibold text-gray-900 mb-2">Solutions</h4>
                  <div className="space-y-1">
                    {solutionsItems.map((item, index) => (
                      <Link
                        key={index}
                        href={item.href}
                        className="block py-2 text-sm text-gray-600 hover:text-blue-600"
                        onClick={onClose}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </nav>
          </div>

          {/* Footer CTA */}
          <div className="border-t border-gray-100 p-6 bg-gradient-to-r from-blue-50 to-gray-50">
            <Link
              href="/request-demo"
              className="block w-full text-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:opacity-90 transition-opacity mb-4"
              onClick={onClose}
            >
              Request a Demo
            </Link>
            <div className="flex items-center justify-center gap-6 text-sm text-gray-600">
              <Link href="/login" onClick={onClose}>Login</Link>
              <Link href="/contact" onClick={onClose}>Contact Sales</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [onBlueSection, setOnBlueSection] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Check if we're on a blue section by looking at the background color
      const sections = document.querySelectorAll('section');
      let isOnBlue = false;
      
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const headerHeight = 80; // Approximate header height
        
        // Check if section is at the top of viewport (accounting for header)
        if (rect.top <= headerHeight && rect.bottom > headerHeight) {
          const bgClass = section.className;
          if (bgClass.includes('from-blue-600') || bgClass.includes('bg-blue')) {
            isOnBlue = true;
          }
        }
      });
      
      setOnBlueSection(isOnBlue);
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const headerBgClass = onBlueSection
    ? 'bg-blue-600/90 backdrop-blur-md border-b border-blue-500/50 shadow-lg'
    : scrolled 
      ? 'bg-white/90 backdrop-blur-md border-b border-gray-200/50 shadow-lg' 
      : 'bg-white border-b border-gray-100';

  const textColorClass = onBlueSection ? 'text-white' : 'text-gray-700';
  const hoverTextColorClass = onBlueSection ? 'hover:text-blue-100' : 'hover:text-gray-900';

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${headerBgClass}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Logo />
              <span className={`ml-2 text-lg font-semibold transition-colors duration-300 ${
                onBlueSection ? 'text-white' : 'bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent'
              }`}>
                Weleba
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              <PlatformMegaDropdown onBlueSection={onBlueSection} />
              
              <Link 
                href="/pricing" 
                className={`group px-4 py-2.5 text-[15px] font-medium transition-all duration-200 relative ${textColorClass} ${hoverTextColorClass}`}
              >
                Pricing
                <span className={`absolute bottom-0 left-4 right-4 h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                  onBlueSection ? 'bg-white' : 'bg-gradient-to-r from-blue-500 to-purple-500'
                }`} />
              </Link>

              <SimpleDropdown label="Solutions" items={solutionsItems} width="w-56" onBlueSection={onBlueSection} />
              <SimpleDropdown label="Resources" items={resourcesItems} width="w-48" onBlueSection={onBlueSection} />
              <SimpleDropdown label="Company" items={companyItems} width="w-48" onBlueSection={onBlueSection} />

              <Link 
                href="/stories" 
                className={`group px-4 py-2.5 text-[15px] font-medium transition-all duration-200 relative ${textColorClass} ${hoverTextColorClass}`}
              >
                Customer Stories
                <span className={`absolute bottom-0 left-4 right-4 h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                  onBlueSection ? 'bg-white' : 'bg-gradient-to-r from-blue-500 to-purple-500'
                }`} />
              </Link>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              <Link 
                href="/login" 
                className={`hidden lg:block font-medium text-sm transition-colors ${
                  onBlueSection ? 'text-white hover:text-blue-100' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Sign In
              </Link>

              <button className={`hidden lg:flex items-center gap-1.5 transition-colors p-2 rounded-lg ${
                onBlueSection ? 'text-white hover:text-blue-100 hover:bg-blue-500/20' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}>
                <GlobeIcon />
                <span className="text-sm font-medium">EN</span>
              </button>

              <Link
                href="/request-demo"
                className={`hidden lg:inline-flex items-center gap-2 px-5 py-2.5 font-medium rounded-lg hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl ${
                  onBlueSection 
                    ? 'bg-white text-blue-600' 
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                }`}
              >
                Request Demo
                <ArrowRightIcon size={14} />
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Open menu"
              >
                <MenuIcon />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Spacer */}
      <div className="h-16 lg:h-20" />
    </>
  );
}