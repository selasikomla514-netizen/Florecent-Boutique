import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, Lock, Instagram, Facebook } from 'lucide-react';
import { BoutiqueSettings, Department } from '../types';
import { Reveal, StaggerItem } from './Reveal';
import { prefetchModal, prefetchPage } from '../utils/prefetch';

interface FooterProps {
  settings: BoutiqueSettings;
  setActivePage: (page: string) => void;
  setSelectedDepartment: (dept: Department | 'all') => void;
  setSelectedCategory: (cat: string) => void;
  openAdminModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  setActivePage,
  setSelectedDepartment,
  setSelectedCategory,
  openAdminModal,
}) => {
  const navigateToDepartment = (dept: Department) => {
    setSelectedDepartment(dept);
    setSelectedCategory('all');
    setActivePage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111111] text-white pt-12 pb-8 border-t-4 border-[#FF7900]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-stone-800 text-xs text-stone-400">
          {/* Col 1: Brand & About */}
          <StaggerItem index={0} staggerStep={0.04} className="space-y-3">
            <span className="font-heading font-bold text-lg text-white uppercase tracking-[0.09em] block">
              Florecent Boutique
            </span>
            <p className="text-stone-400 leading-relaxed">
              Your premier boutique in Ghana for stylish Women&apos;s dresses, designer shoes, luxury bags, men&apos;s fashion, and children&apos;s occasion collections.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={settings.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-stone-800 hover:bg-[#FF7900] text-white flex items-center justify-center transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={settings.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-stone-800 hover:bg-[#FF7900] text-white flex items-center justify-center transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </StaggerItem>

          {/* Col 2: Quick Links */}
          <StaggerItem index={1} staggerStep={0.04} className="space-y-3">
            <h4 className="font-semibold text-white uppercase tracking-[0.12em] text-xs">
              Quick Navigation
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => {
                    setActivePage('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#FF7900] hover:translate-x-0.5 active:translate-x-0.5 transition-[transform,color] duration-200 inline-block"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setSelectedDepartment('all');
                    setSelectedCategory('all');
                    setActivePage('shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onMouseEnter={() => prefetchPage('shop')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="hover:text-[#FF7900] hover:translate-x-0.5 active:translate-x-0.5 transition-[transform,color] duration-200 inline-block"
                >
                  Product Catalogue
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onMouseEnter={() => prefetchPage('about')}
                  onTouchStart={() => prefetchPage('about')}
                  className="hover:text-[#FF7900] hover:translate-x-0.5 active:translate-x-0.5 transition-[transform,color] duration-200 inline-block"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onMouseEnter={() => prefetchPage('contact')}
                  onTouchStart={() => prefetchPage('contact')}
                  className="hover:text-[#FF7900] hover:translate-x-0.5 active:translate-x-0.5 transition-[transform,color] duration-200 inline-block"
                >
                  Contact &amp; Location
                </button>
              </li>
            </ul>
          </StaggerItem>

          {/* Col 3: Departments */}
          <StaggerItem index={2} staggerStep={0.04} className="space-y-3">
            <h4 className="font-semibold text-white uppercase tracking-[0.12em] text-xs">
              Departments
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => navigateToDepartment('women')}
                  onMouseEnter={() => prefetchPage('shop')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="hover:text-[#FF7900] hover:translate-x-0.5 active:translate-x-0.5 transition-[transform,color] duration-200 inline-block"
                >
                  Women&apos;s Collection
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToDepartment('men')}
                  onMouseEnter={() => prefetchPage('shop')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="hover:text-[#FF7900] hover:translate-x-0.5 active:translate-x-0.5 transition-[transform,color] duration-200 inline-block"
                >
                  Men&apos;s Collection
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToDepartment('boys')}
                  onMouseEnter={() => prefetchPage('shop')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="hover:text-[#FF7900] hover:translate-x-0.5 active:translate-x-0.5 transition-[transform,color] duration-200 inline-block"
                >
                  Boys&apos; Collection
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToDepartment('girls')}
                  onMouseEnter={() => prefetchPage('shop')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="hover:text-[#FF7900] hover:translate-x-0.5 active:translate-x-0.5 transition-[transform,color] duration-200 inline-block"
                >
                  Girls&apos; Collection
                </button>
              </li>
            </ul>
          </StaggerItem>

          {/* Col 4: Contact & Hours */}
          <StaggerItem index={3} staggerStep={0.04} className="space-y-3">
            <h4 className="font-semibold text-white uppercase tracking-[0.12em] text-xs">
              Contact &amp; Delivery
            </h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#FF7900] shrink-0 mt-0.5" />
                <span>{settings.address}, {settings.city}, {settings.country}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#FF7900] shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-[#FF7900] transition-colors duration-200">
                  {settings.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-[#FF7900] shrink-0 fill-current" />
                <a
                  href={`https://wa.me/${settings.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF7900] transition-colors duration-200"
                >
                  Order via WhatsApp
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#FF7900] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#FF7900] transition-colors duration-200">
                  {settings.email}
                </a>
              </div>
            </div>
          </StaggerItem>
        </div>

        {/* Bottom Bar */}
        <Reveal delay={0.06} yOffset={10} duration={0.28} className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} {settings.businessName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Prices in Ghana Cedis (GH₵)</span>
            <span>·</span>
            <button
              onClick={openAdminModal}
              onMouseEnter={() => prefetchModal('admin')}
              onTouchStart={() => prefetchModal('admin')}
              className="text-stone-400 hover:text-[#FF7900] flex items-center gap-1 transition-colors duration-200"
            >
              <Lock className="w-3 h-3" />
              <span>Admin</span>
            </button>
          </div>
        </Reveal>
      </div>
    </footer>
  );
};
