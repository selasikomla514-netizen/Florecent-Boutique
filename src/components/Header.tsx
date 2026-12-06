import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, ChevronDown, Phone, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BoutiqueSettings, Department } from '../types';
import { PREMIUM_EASE } from './Reveal';
import { prefetchModal, prefetchPage } from '../utils/prefetch';

interface HeaderProps {
  settings: BoutiqueSettings;
  activePage: string;
  setActivePage: (page: string) => void;
  selectedDepartment: Department | 'all';
  setSelectedDepartment: (dept: Department | 'all') => void;
  setSelectedCategory: (cat: string) => void;
  cartCount: number;
  openCart: () => void;
  openSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  activePage,
  setActivePage,
  selectedDepartment,
  setSelectedDepartment,
  setSelectedCategory,
  cartCount,
  openCart,
  openSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [womenOpen, setWomenOpen] = useState(false);
  const [menOpen, setMenOpen] = useState(false);
  const [kidsOpen, setKidsOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToDepartment = (dept: Department) => {
    setSelectedDepartment(dept);
    setSelectedCategory('all');
    setActivePage('shop');
    setMobileMenuOpen(false);
    setWomenOpen(false);
    setMenOpen(false);
    setKidsOpen(false);
  };

  const navigateToCategory = (dept: Department, category: string) => {
    setSelectedDepartment(dept);
    setSelectedCategory(category);
    setActivePage('shop');
    setMobileMenuOpen(false);
    setWomenOpen(false);
    setMenOpen(false);
    setKidsOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full ${
        isScrolled ? 'shadow-md' : 'shadow-xs'
      }`}
    >
      {/* 1. Slim Orange Top Announcement / Contact Bar */}
      <div className="bg-[#FF7900] text-white text-xs py-2 px-4 border-b border-orange-600/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="font-semibold text-white tracking-wide truncate">
              {settings.announcement || 'Nationwide Delivery in Ghana · Order Directly on WhatsApp'}
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0 text-white font-medium">
            <a
              href={`tel:${settings.phone}`}
              className="flex items-center gap-1.5 hover:text-stone-900 transition-colors duration-200"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{settings.phone}</span>
            </a>
            <span className="hidden sm:inline text-white/50">|</span>
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-stone-900 transition-colors duration-200"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span className="hidden sm:inline">WhatsApp Order</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Brand & Navigation Bar (Orange & Clean White) */}
      <div className="bg-[#FF7900] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
            {/* Logo / Brand Name */}
            <button
              onClick={() => {
                setActivePage('home');
                setSelectedDepartment('all');
                setSelectedCategory('all');
              }}
              className="text-left focus:outline-none flex items-center gap-2 transition-[transform,opacity] duration-200 hover:opacity-90 active:scale-[0.98] will-change-transform"
            >
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl sm:text-2xl tracking-[0.09em] text-white uppercase leading-tight">
                  Florecent Boutique
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/90 -mt-0.5 font-medium">
                  Fashion · Accra, Ghana
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.04em] font-medium text-white">
              <button
                onClick={() => {
                  setActivePage('home');
                  setSelectedDepartment('all');
                  setSelectedCategory('all');
                }}
                data-active={activePage === 'home'}
                className={`nav-link-indicator py-1 hover:text-stone-900 transition-colors duration-200 ${
                  activePage === 'home' ? 'font-bold' : ''
                }`}
              >
                Home
              </button>

              {/* Women Dropdown */}
              <div
                className="relative py-2 group"
                onMouseEnter={() => {
                  setWomenOpen(true);
                  prefetchPage('shop');
                }}
                onMouseLeave={() => setWomenOpen(false)}
              >
                <button
                  onClick={() => navigateToDepartment('women')}
                  onTouchStart={() => prefetchPage('shop')}
                  data-active={activePage === 'shop' && selectedDepartment === 'women'}
                  className={`nav-link-indicator flex items-center gap-1 py-1 hover:text-stone-900 transition-colors duration-200 ${
                    activePage === 'shop' && selectedDepartment === 'women'
                      ? 'font-bold'
                      : ''
                  }`}
                >
                  <span>Women</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-250 ease-out ${
                      womenOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {womenOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                      className="absolute top-full left-0 w-48 bg-white text-stone-900 shadow-lg rounded border border-stone-200 py-2 z-50 text-xs origin-top overflow-hidden"
                    >
                      <button
                        onClick={() => navigateToDepartment('women')}
                        className="w-full text-left px-4 py-2 hover:bg-[#F5F5F5] font-semibold text-[#FF7900] transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        All Women&apos;s
                      </button>
                      <button
                        onClick={() => navigateToCategory('women', 'dresses')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Dresses
                      </button>
                      <button
                        onClick={() => navigateToCategory('women', 'shoes')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Women&apos;s Shoes
                      </button>
                      <button
                        onClick={() => navigateToCategory('women', 'bags')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Women&apos;s Bags
                      </button>
                      <button
                        onClick={() => navigateToCategory('women', 'suits')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Ladies&apos; Suits
                      </button>
                      <button
                        onClick={() => navigateToCategory('women', 'accessories')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Accessories
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Men Dropdown */}
              <div
                className="relative py-2 group"
                onMouseEnter={() => {
                  setMenOpen(true);
                  prefetchPage('shop');
                }}
                onMouseLeave={() => setMenOpen(false)}
              >
                <button
                  onClick={() => navigateToDepartment('men')}
                  onTouchStart={() => prefetchPage('shop')}
                  data-active={activePage === 'shop' && selectedDepartment === 'men'}
                  className={`nav-link-indicator flex items-center gap-1 py-1 hover:text-stone-900 transition-colors duration-200 ${
                    activePage === 'shop' && selectedDepartment === 'men'
                      ? 'font-bold'
                      : ''
                  }`}
                >
                  <span>Men</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-250 ease-out ${
                      menOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {menOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                      className="absolute top-full left-0 w-48 bg-white text-stone-900 shadow-lg rounded border border-stone-200 py-2 z-50 text-xs origin-top overflow-hidden"
                    >
                      <button
                        onClick={() => navigateToDepartment('men')}
                        className="w-full text-left px-4 py-2 hover:bg-[#F5F5F5] font-semibold text-[#FF7900] transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        All Men&apos;s
                      </button>
                      <button
                        onClick={() => navigateToCategory('men', 'shirts')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Shirts
                      </button>
                      <button
                        onClick={() => navigateToCategory('men', 'shoes')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Men&apos;s Shoes
                      </button>
                      <button
                        onClick={() => navigateToCategory('men', 'jeans-chinos')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Jeans &amp; Chinos
                      </button>
                      <button
                        onClick={() => navigateToCategory('men', 'suits')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Suits
                      </button>
                      <button
                        onClick={() => navigateToCategory('men', 'polos')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Polos
                      </button>
                      <button
                        onClick={() => navigateToCategory('men', 'sandals')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Sandals
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Kids Dropdown (Boys & Girls) */}
              <div
                className="relative py-2 group"
                onMouseEnter={() => {
                  setKidsOpen(true);
                  prefetchPage('shop');
                }}
                onMouseLeave={() => setKidsOpen(false)}
              >
                <button
                  onClick={() => navigateToDepartment('boys')}
                  onTouchStart={() => prefetchPage('shop')}
                  data-active={activePage === 'shop' && (selectedDepartment === 'boys' || selectedDepartment === 'girls')}
                  className={`nav-link-indicator flex items-center gap-1 py-1 hover:text-stone-900 transition-colors duration-200 ${
                    activePage === 'shop' && (selectedDepartment === 'boys' || selectedDepartment === 'girls')
                      ? 'font-bold'
                      : ''
                  }`}
                >
                  <span>Kids</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-250 ease-out ${
                      kidsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {kidsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                      className="absolute top-full left-0 w-48 bg-white text-stone-900 shadow-lg rounded border border-stone-200 py-2 z-50 text-xs origin-top overflow-hidden"
                    >
                      <button
                        onClick={() => navigateToDepartment('boys')}
                        className="w-full text-left px-4 py-2 hover:bg-[#F5F5F5] font-semibold text-[#FF7900] transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Boys&apos; Department
                      </button>
                      <button
                        onClick={() => navigateToCategory('boys', 'clothing')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Boys&apos; Clothing
                      </button>
                      <button
                        onClick={() => navigateToCategory('boys', 'shoes')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Boys&apos; Shoes
                      </button>
                      <div className="border-t border-stone-100 my-1"></div>
                      <button
                        onClick={() => navigateToDepartment('girls')}
                        className="w-full text-left px-4 py-2 hover:bg-[#F5F5F5] font-semibold text-[#FF7900] transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Girls&apos; Department
                      </button>
                      <button
                        onClick={() => navigateToCategory('girls', 'clothing')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Girls&apos; Clothing
                      </button>
                      <button
                        onClick={() => navigateToCategory('girls', 'shoes')}
                        className="w-full text-left px-4 py-1.5 hover:bg-[#F5F5F5] text-stone-700 hover:text-black transition-[transform,background-color] duration-200 hover:translate-x-1 active:translate-x-1"
                      >
                        Girls&apos; Shoes
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => setActivePage('about')}
                onMouseEnter={() => prefetchPage('about')}
                onTouchStart={() => prefetchPage('about')}
                data-active={activePage === 'about'}
                className={`nav-link-indicator py-1 hover:text-stone-900 transition-colors duration-200 ${
                  activePage === 'about' ? 'font-bold' : ''
                }`}
              >
                About Us
              </button>

              <button
                onClick={() => setActivePage('contact')}
                onMouseEnter={() => prefetchPage('contact')}
                onTouchStart={() => prefetchPage('contact')}
                data-active={activePage === 'contact'}
                className={`nav-link-indicator py-1 hover:text-stone-900 transition-colors duration-200 ${
                  activePage === 'contact' ? 'font-bold' : ''
                }`}
              >
                Contact
              </button>
            </nav>

            {/* Right Action Icons (Search, Cart, Mobile Toggle) */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={openSearch}
                onMouseEnter={() => prefetchModal('search')}
                onTouchStart={() => prefetchModal('search')}
                className="p-2 hover:bg-white/20 rounded-full text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
                aria-label="Search collection"
                title="Search collection"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                onClick={openCart}
                onMouseEnter={() => prefetchModal('cart')}
                onTouchStart={() => prefetchModal('cart')}
                className="relative p-2 hover:bg-white/20 rounded-full text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
                aria-label="Order basket"
                title="Order basket"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#111111] text-white text-[10px] font-bold h-5 min-w-[20px] px-1 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-white/20 rounded-md text-white transition-[transform,background-color] duration-200 active:scale-95 will-change-transform"
                aria-label="Toggle navigation"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: PREMIUM_EASE }}
            className="lg:hidden fixed inset-x-0 top-[97px] sm:top-[113px] bottom-0 bg-white z-50 overflow-y-auto border-t border-stone-200 p-6 space-y-4 shadow-xl"
          >
            <button
              onClick={() => {
                setActivePage('home');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left font-medium text-base text-stone-900 hover:text-[#FF7900] pb-2 border-b border-stone-100 transition-colors duration-200"
            >
              Home
            </button>

            {/* Women Accordion */}
            <div className="border-b border-stone-100 pb-2">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => navigateToDepartment('women')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="font-medium text-base text-stone-900 hover:text-[#FF7900] transition-colors duration-200"
                >
                  Women&apos;s Collection
                </button>
                <button
                  onClick={() => setMobileExpanded(mobileExpanded === 'women' ? null : 'women')}
                  className="p-1 text-stone-500"
                  aria-label="Expand women categories"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-250 ease-out ${
                      mobileExpanded === 'women' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
              <AnimatePresence>
                {mobileExpanded === 'women' && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: PREMIUM_EASE }}
                  >
                    <div className="pl-4 pt-2 space-y-2 text-sm text-stone-600">
                      <button onClick={() => navigateToCategory('women', 'dresses')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Dresses
                      </button>
                      <button onClick={() => navigateToCategory('women', 'shoes')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Women&apos;s Shoes
                      </button>
                      <button onClick={() => navigateToCategory('women', 'bags')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Women&apos;s Bags
                      </button>
                      <button onClick={() => navigateToCategory('women', 'suits')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Ladies&apos; Suits
                      </button>
                      <button onClick={() => navigateToCategory('women', 'accessories')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Accessories
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Men Accordion */}
            <div className="border-b border-stone-100 pb-2">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => navigateToDepartment('men')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="font-medium text-base text-stone-900 hover:text-[#FF7900] transition-colors duration-200"
                >
                  Men&apos;s Collection
                </button>
                <button
                  onClick={() => setMobileExpanded(mobileExpanded === 'men' ? null : 'men')}
                  className="p-1 text-stone-500"
                  aria-label="Expand men categories"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-250 ease-out ${
                      mobileExpanded === 'men' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
              <AnimatePresence>
                {mobileExpanded === 'men' && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: PREMIUM_EASE }}
                  >
                    <div className="pl-4 pt-2 space-y-2 text-sm text-stone-600">
                      <button onClick={() => navigateToCategory('men', 'shirts')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Shirts
                      </button>
                      <button onClick={() => navigateToCategory('men', 'shoes')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Men&apos;s Shoes
                      </button>
                      <button onClick={() => navigateToCategory('men', 'jeans-chinos')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Jeans &amp; Chinos
                      </button>
                      <button onClick={() => navigateToCategory('men', 'suits')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Suits
                      </button>
                      <button onClick={() => navigateToCategory('men', 'polos')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Polos
                      </button>
                      <button onClick={() => navigateToCategory('men', 'sandals')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Sandals
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Kids Accordion (Boys & Girls) */}
            <div className="border-b border-stone-100 pb-2">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => navigateToDepartment('boys')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="font-medium text-base text-stone-900 hover:text-[#FF7900] transition-colors duration-200"
                >
                  Kids
                </button>
                <button
                  onClick={() => setMobileExpanded(mobileExpanded === 'kids' ? null : 'kids')}
                  className="p-1 text-stone-500"
                  aria-label="Expand kids categories"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-250 ease-out ${
                      mobileExpanded === 'kids' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
              <AnimatePresence>
                {mobileExpanded === 'kids' && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: PREMIUM_EASE }}
                  >
                    <div className="pl-4 pt-2 space-y-2 text-sm text-stone-600">
                      <button onClick={() => navigateToDepartment('boys')} className="block font-semibold text-[#FF7900]">
                        Boys&apos; Department
                      </button>
                      <button onClick={() => navigateToCategory('boys', 'clothing')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Boys&apos; Clothing
                      </button>
                      <button onClick={() => navigateToCategory('boys', 'shoes')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Boys&apos; Shoes
                      </button>
                      <button onClick={() => navigateToDepartment('girls')} className="block font-semibold text-[#FF7900] pt-1">
                        Girls&apos; Department
                      </button>
                      <button onClick={() => navigateToCategory('girls', 'clothing')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Girls&apos; Clothing
                      </button>
                      <button onClick={() => navigateToCategory('girls', 'shoes')} className="block hover:text-[#FF7900] transition-colors duration-200">
                        Girls&apos; Shoes
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => {
                setActivePage('about');
                setMobileMenuOpen(false);
              }}
              onTouchStart={() => prefetchPage('about')}
              className="block w-full text-left font-medium text-base text-stone-900 hover:text-[#FF7900] pb-2 border-b border-stone-100 transition-colors duration-200"
            >
              About Us
            </button>

            <button
              onClick={() => {
                setActivePage('contact');
                setMobileMenuOpen(false);
              }}
              onTouchStart={() => prefetchPage('contact')}
              className="block w-full text-left font-medium text-base text-stone-900 hover:text-[#FF7900] transition-colors duration-200"
            >
              Contact
            </button>

            <div className="pt-4 mt-4 border-t border-stone-200">
              <p className="text-xs text-stone-500 uppercase tracking-wider mb-1 font-semibold">Phone Contact</p>
              <p className="text-sm font-semibold text-stone-900">{settings.phone}</p>
              <p className="text-xs text-stone-500 mt-0.5">{settings.address}, {settings.city}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
