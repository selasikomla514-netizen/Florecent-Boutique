import React from 'react';
import { Gem, Truck, MessageCircle } from 'lucide-react';
import { BoutiqueSettings } from '../types';
import { ImageReveal, Reveal, StaggerItem } from '../components/Reveal';
import { prefetchPage } from '../utils/prefetch';

interface AboutPageProps {
  settings: BoutiqueSettings;
  setActivePage: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ setActivePage }) => {
  return (
    <div className="bg-white text-[#111111]">
      {/* Orange Banner Header */}
      <section className="bg-[#FF7900] text-white py-12 sm:py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal immediate duration={0.26} yOffset={12}>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-white/90 block mb-2">
              Florecent Boutique Ghana
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-[0.1em]">
              About Our Boutique
            </h1>
          </Reveal>
          <Reveal immediate delay={0.05} duration={0.28} yOffset={12}>
            <p className="text-xs sm:text-sm text-white/90 mt-2 max-w-xl mx-auto leading-relaxed">
              Providing high-quality fashion collections for Women, Men, Boys, and Girls with convenient WhatsApp ordering and nationwide delivery across Ghana.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Story Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Image */}
            <ImageReveal delay={0.04} duration={0.32}>
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden bg-[#F5F5F5] border border-stone-200 group">
                <img
                  src="/images/dept-women-collection.webp"
                  alt="Florecent Boutique Fashion"
                  width={736}
                  height={529}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-300 ease-out will-change-transform"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-250 ease-out" />
              </div>
            </ImageReveal>

            {/* Text */}
            <Reveal delay={0.06} duration={0.28} className="space-y-4">
              <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#FF7900] block">
                Our Story &amp; Values
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#111111]">
                Elegant Fashion for Every Occasion
              </h2>
              <p className="text-sm text-[#777777] leading-relaxed">
                Florecent Boutique is an established boutique fashion brand in Ghana offering stylish and affordable luxury clothing, shoes, and accessories.
              </p>
              <p className="text-sm text-[#777777] leading-relaxed">
                We specialize in curated collections for women including stunning evening dresses and suits, sharp men&apos;s shirts and tailoring, as well as formal and smart-casual clothing for boys and girls. Every piece is selected for durability, comfort, and head-turning style.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => setActivePage('shop')}
                  onMouseEnter={() => prefetchPage('shop')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="bg-[#111111] hover:bg-black text-white text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
                >
                  SHOP CATALOGUE
                </button>
                <button
                  onClick={() => setActivePage('contact')}
                  onMouseEnter={() => prefetchPage('contact')}
                  onTouchStart={() => prefetchPage('contact')}
                  className="bg-[#FF7900] hover:bg-[#E66D00] text-white text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
                >
                  CONTACT US
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3 Simple Value Blocks */}
      <section className="py-12 bg-[#F5F5F5] border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center sm:text-left">
            <StaggerItem index={0} staggerStep={0.04}>
              <div className="h-full bg-white p-6 rounded-xs border border-stone-200 shadow-xs space-y-2 hover:border-[#FF7900] hover:-translate-y-1 active:-translate-y-0.5 transition-[transform,border-color] duration-250 ease-out">
                <Gem className="w-6 h-6 text-[#FF7900] mx-auto sm:mx-0" />
                <h3 className="font-heading font-semibold text-lg text-[#111111]">Quality Assured</h3>
                <p className="text-xs text-[#777777] leading-relaxed">
                  Hand-picked fabrics, durable stitching, and genuine leather shoes and bags that stand the test of time.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem index={1} staggerStep={0.04}>
              <div className="h-full bg-white p-6 rounded-xs border border-stone-200 shadow-xs space-y-2 hover:border-[#FF7900] hover:-translate-y-1 active:-translate-y-0.5 transition-[transform,border-color] duration-250 ease-out">
                <Truck className="w-6 h-6 text-[#FF7900] mx-auto sm:mx-0" />
                <h3 className="font-heading font-semibold text-lg text-[#111111]">Nationwide Ghana Delivery</h3>
                <p className="text-xs text-[#777777] leading-relaxed">
                  Fast same-day delivery in Accra and reliable express parcel services to Kumasi, Takoradi, Tamale, and all 16 regions.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem index={2} staggerStep={0.04}>
              <div className="h-full bg-white p-6 rounded-xs border border-stone-200 shadow-xs space-y-2 hover:border-[#FF7900] hover:-translate-y-1 active:-translate-y-0.5 transition-[transform,border-color] duration-250 ease-out">
                <MessageCircle className="w-6 h-6 text-[#FF7900] mx-auto sm:mx-0" />
                <h3 className="font-heading font-semibold text-lg text-[#111111]">WhatsApp Ordering</h3>
                <p className="text-xs text-[#777777] leading-relaxed">
                  No complex payment forms required. Send your selected items straight to our WhatsApp for immediate confirmation.
                </p>
              </div>
            </StaggerItem>
          </div>
        </div>
      </section>
    </div>
  );
};
