import React, { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BoutiqueSettings, Department, Product, Testimonial } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ImageReveal, Reveal, StaggerItem } from '../components/Reveal';
import { prefetchPage } from '../utils/prefetch';

interface HomePageProps {
  settings: BoutiqueSettings;
  products: Product[];
  testimonials: Testimonial[];
  setActivePage: (page: string) => void;
  setSelectedDepartment: (dept: Department | 'all') => void;
  setSelectedCategory: (cat: string) => void;
  onQuickView: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  settings,
  products,
  setActivePage,
  setSelectedDepartment,
  setSelectedCategory,
  onQuickView,
}) => {
  const [productFilterTab, setProductFilterTab] = useState<Department | 'all'>('all');

  const navigateToDepartment = (dept: Department) => {
    setSelectedDepartment(dept);
    setSelectedCategory('all');
    setActivePage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCategory = (dept: Department, category: string) => {
    setSelectedDepartment(dept);
    setSelectedCategory(category);
    setActivePage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = products
    .filter((p) => (productFilterTab === 'all' ? true : p.department === productFilterTab))
    .slice(0, 8);

  return (
    <div className="bg-white text-[#111111]">
      {/* 2. SIMPLE CATEGORY BROWSING SECTION */}
      <section className="py-8 sm:py-12 border-b border-stone-200 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal immediate duration={0.26} yOffset={12} className="text-center mb-6 sm:mb-8">
            <h2 className="font-heading text-xl sm:text-2xl font-bold uppercase tracking-[0.12em] text-[#111111]">
              Shop by Department
            </h2>
            <p className="text-xs text-[#777777] mt-1 tracking-wide">
              Select a category to browse our boutique collection
            </p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {/* Category: Women (First Hero Image - Eager LCP) */}
            <StaggerItem index={0} staggerStep={0.04} immediate>
              <button
                onClick={() => navigateToDepartment('women')}
                onMouseEnter={() => prefetchPage('shop')}
                onTouchStart={() => prefetchPage('shop')}
                className="w-full group bg-white p-4 rounded-sm border border-stone-200 shadow-xs hover:border-[#FF7900] hover:-translate-y-1 active:-translate-y-0.5 text-center transition-[transform,border-color] duration-250 ease-out"
              >
                <div className="relative aspect-[3/4] bg-[#F5F5F5] rounded-xs overflow-hidden mb-3">
                  <img
                    src="/images/dept-women-collection.webp"
                    alt="Women"
                    width={736}
                    height={529}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-300 ease-out will-change-transform"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-250 ease-out" />
                </div>
                <span className="font-semibold text-sm text-[#111111] group-hover:text-[#FF7900] uppercase tracking-[0.1em] block transition-colors duration-200">
                  Women
                </span>
                <span className="text-xs text-[#777777] inline-block transition-transform duration-250 group-hover:translate-x-0.5 group-active:translate-x-0.5">
                  View Collection &rarr;
                </span>
              </button>
            </StaggerItem>

            {/* Category: Men */}
            <StaggerItem index={1} staggerStep={0.04} immediate>
              <button
                onClick={() => navigateToDepartment('men')}
                onMouseEnter={() => prefetchPage('shop')}
                onTouchStart={() => prefetchPage('shop')}
                className="w-full group bg-white p-4 rounded-sm border border-stone-200 shadow-xs hover:border-[#FF7900] hover:-translate-y-1 active:-translate-y-0.5 text-center transition-[transform,border-color] duration-250 ease-out"
              >
                <div className="relative aspect-[3/4] bg-[#F5F5F5] rounded-xs overflow-hidden mb-3">
                  <img
                    src="/images/dept-men-collection.webp"
                    alt="Men"
                    width={720}
                    height={960}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-300 ease-out will-change-transform"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-250 ease-out" />
                </div>
                <span className="font-semibold text-sm text-[#111111] group-hover:text-[#FF7900] uppercase tracking-[0.1em] block transition-colors duration-200">
                  Men
                </span>
                <span className="text-xs text-[#777777] inline-block transition-transform duration-250 group-hover:translate-x-0.5 group-active:translate-x-0.5">
                  View Collection &rarr;
                </span>
              </button>
            </StaggerItem>

            {/* Category: Boys */}
            <StaggerItem index={2} staggerStep={0.04} immediate>
              <button
                onClick={() => navigateToDepartment('boys')}
                onMouseEnter={() => prefetchPage('shop')}
                onTouchStart={() => prefetchPage('shop')}
                className="w-full group bg-white p-4 rounded-sm border border-stone-200 shadow-xs hover:border-[#FF7900] hover:-translate-y-1 active:-translate-y-0.5 text-center transition-[transform,border-color] duration-250 ease-out"
              >
                <div className="relative aspect-[3/4] bg-[#F5F5F5] rounded-xs overflow-hidden mb-3">
                  <img
                    src="/images/dept-boys-collection.webp"
                    alt="Boys"
                    width={736}
                    height={981}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-300 ease-out will-change-transform"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-250 ease-out" />
                </div>
                <span className="font-semibold text-sm text-[#111111] group-hover:text-[#FF7900] uppercase tracking-[0.1em] block transition-colors duration-200">
                  Boys
                </span>
                <span className="text-xs text-[#777777] inline-block transition-transform duration-250 group-hover:translate-x-0.5 group-active:translate-x-0.5">
                  View Collection &rarr;
                </span>
              </button>
            </StaggerItem>

            {/* Category: Girls */}
            <StaggerItem index={3} staggerStep={0.04} immediate>
              <button
                onClick={() => navigateToDepartment('girls')}
                onMouseEnter={() => prefetchPage('shop')}
                onTouchStart={() => prefetchPage('shop')}
                className="w-full group bg-white p-4 rounded-sm border border-stone-200 shadow-xs hover:border-[#FF7900] hover:-translate-y-1 active:-translate-y-0.5 text-center transition-[transform,border-color] duration-250 ease-out"
              >
                <div className="relative aspect-[3/4] bg-[#F5F5F5] rounded-xs overflow-hidden mb-3">
                  <img
                    src="/images/dept-girls-collection.webp"
                    alt="Girls"
                    width={800}
                    height={1201}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-300 ease-out will-change-transform"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-250 ease-out" />
                </div>
                <span className="font-semibold text-sm text-[#111111] group-hover:text-[#FF7900] uppercase tracking-[0.1em] block transition-colors duration-200">
                  Girls
                </span>
                <span className="text-xs text-[#777777] inline-block transition-transform duration-250 group-hover:translate-x-0.5 group-active:translate-x-0.5">
                  View Collection &rarr;
                </span>
              </button>
            </StaggerItem>
          </div>
        </div>
      </section>

      {/* 3. WOMEN'S COLLECTION PROMOTIONAL BANNER (ORANGE BACKGROUND) */}
      <section className="bg-[#FF7900] text-white py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Image side */}
            <ImageReveal delay={0.04} duration={0.32}>
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden bg-black/10 group">
                <img
                  src="/images/dept-women-collection.webp"
                  alt="Women Fashion Collection"
                  width={736}
                  height={529}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-300 ease-out will-change-transform"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-250 ease-out" />
              </div>
            </ImageReveal>

            {/* Text side */}
            <Reveal delay={0.06} duration={0.28} className="space-y-4">
              <span className="text-xs uppercase tracking-[0.18em] font-semibold text-white/90 block">
                Exclusive Collection
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
                Women&apos;s Fashion Collection
              </h2>
              <p className="text-sm text-white/90 leading-relaxed font-normal">
                Discover our curated range of tailored silk evening gowns, chic ladies&apos; suits, luxury bags, and designer footwear. Sourced with the finest fabrics and designed for effortless elegance.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => navigateToDepartment('women')}
                  onMouseEnter={() => prefetchPage('shop')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="bg-[#111111] hover:bg-black text-white text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
                >
                  SHOP NOW
                </button>
                <button
                  onClick={() => navigateToCategory('women', 'dresses')}
                  onMouseEnter={() => prefetchPage('shop')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="bg-white hover:bg-stone-100 text-[#FF7900] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
                >
                  VIEW LOOKBOOK
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. WOMEN'S SHOES COLLECTION (WHITE BACKGROUND, HORIZONTAL LAYOUT) */}
      <section className="py-12 sm:py-16 bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Text Left */}
            <Reveal delay={0.05} duration={0.28} className="space-y-3 order-2 md:order-1">
              <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#FF7900] block">
                Footwear
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#111111]">
                Women&apos;s Shoes Collection
              </h2>
              <p className="text-sm text-[#777777] leading-relaxed">
                Step out in style with our elegant collection of women&apos;s stilettos, pointed slingbacks, and comfortable cushioned designer heels crafted for gala events and everyday sophistication.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => navigateToCategory('women', 'shoes')}
                  onMouseEnter={() => prefetchPage('shop')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="bg-[#111111] hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-[0.12em] px-5 py-2.5 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
                >
                  VIEW LOOKBOOK
                </button>
              </div>
            </Reveal>

            {/* Image Right */}
            <ImageReveal delay={0.04} duration={0.32} className="order-1 md:order-2">
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden bg-[#F5F5F5] group">
                <img
                  src="/images/women-shoes-showcase.webp"
                  alt="Women Shoes"
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-300 ease-out will-change-transform"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-250 ease-out" />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 5. WOMEN'S BAGS COLLECTION (WHITE/LIGHT GREY BACKGROUND, ALTERNATING) */}
      <section className="py-12 sm:py-16 bg-[#F5F5F5] border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Image Left */}
            <ImageReveal delay={0.04} duration={0.32}>
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden bg-white group">
                <img
                  src="/images/women-bags-showcase.webp"
                  alt="Women Handbags"
                  width={736}
                  height={736}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-300 ease-out will-change-transform"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-250 ease-out" />
              </div>
            </ImageReveal>

            {/* Text Right */}
            <Reveal delay={0.06} duration={0.28} className="space-y-3">
              <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#FF7900] block">
                Accessories &amp; Leather
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#111111]">
                Women&apos;s Luxury Bags
              </h2>
              <p className="text-sm text-[#777777] leading-relaxed">
                Complete your wardrobe with structured pebbled calfskin tote bags, shoulder bags, and luxury purses finished with polished gold-tone hardware.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => navigateToCategory('women', 'bags')}
                  onMouseEnter={() => prefetchPage('shop')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="bg-[#FF7900] hover:bg-[#E66D00] text-white text-xs font-semibold uppercase tracking-[0.12em] px-5 py-2.5 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
                >
                  VIEW LOOKBOOK
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. MEN'S FASHION COLLECTION (CLEAN WHITE BACKGROUND, HORIZONTAL) */}
      <section className="py-12 sm:py-16 bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Text Left */}
            <Reveal delay={0.05} duration={0.28} className="space-y-3 order-2 md:order-1">
              <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#FF7900] block">
                Men&apos;s Department
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#111111]">
                Men&apos;s Fashion Collection
              </h2>
              <p className="text-sm text-[#777777] leading-relaxed">
                Bespoke Italian wool blazers, Egyptian cotton French-cuff dress shirts, smart chinos, and handcrafted monkstrap leather shoes tailored for the distinguished gentleman.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => navigateToDepartment('men')}
                  onMouseEnter={() => prefetchPage('shop')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="bg-[#111111] hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-[0.12em] px-5 py-2.5 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
                >
                  VIEW LOOKBOOK
                </button>
              </div>
            </Reveal>

            {/* Image Right */}
            <ImageReveal delay={0.04} duration={0.32} className="order-1 md:order-2">
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden bg-[#F5F5F5] group">
                <img
                  src="/images/dept-men-collection.webp"
                  alt="Men Fashion"
                  width={720}
                  height={960}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-300 ease-out will-change-transform"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-250 ease-out" />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 7. BOYS' COLLECTION (ORANGE/LIGHT GREY ACCENT) */}
      <section className="py-12 sm:py-16 bg-[#F5F5F5] border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Image Left */}
            <ImageReveal delay={0.04} duration={0.32}>
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden bg-white group">
                <img
                  src="/images/dept-boys-collection.webp"
                  alt="Boys Collection"
                  width={736}
                  height={981}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-300 ease-out will-change-transform"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-250 ease-out" />
              </div>
            </ImageReveal>

            {/* Text Right */}
            <Reveal delay={0.06} duration={0.28} className="space-y-3">
              <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#FF7900] block">
                Kids&apos; Department
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#111111]">
                Boys&apos; Collection
              </h2>
              <p className="text-sm text-[#777777] leading-relaxed">
                Smart casual blazers, comfortable occasion trousers, and genuine leather Oxford brogues crafted for young gentlemen attending weddings, family ceremonies, and Sunday services.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => navigateToDepartment('boys')}
                  onMouseEnter={() => prefetchPage('shop')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="bg-[#111111] hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-[0.12em] px-5 py-2.5 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
                >
                  VIEW LOOKBOOK
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. GIRLS' COLLECTION (CLEAN WHITE) */}
      <section className="py-12 sm:py-16 bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Text Left */}
            <Reveal delay={0.05} duration={0.28} className="space-y-3 order-2 md:order-1">
              <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#FF7900] block">
                Kids&apos; Department
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#111111]">
                Girls&apos; Collection
              </h2>
              <p className="text-sm text-[#777777] leading-relaxed">
                Delicate tiered Chantilly lace dresses, soft cotton occasion frocks, and glossy patent Mary Jane shoes adorned with delicate pearl straps for little princesses.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => navigateToDepartment('girls')}
                  onMouseEnter={() => prefetchPage('shop')}
                  onTouchStart={() => prefetchPage('shop')}
                  className="bg-[#FF7900] hover:bg-[#E66D00] text-white text-xs font-semibold uppercase tracking-[0.12em] px-5 py-2.5 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform"
                >
                  VIEW LOOKBOOK
                </button>
              </div>
            </Reveal>

            {/* Image Right */}
            <ImageReveal delay={0.04} duration={0.32} className="order-1 md:order-2">
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden bg-[#F5F5F5] group">
                <img
                  src="/images/dept-girls-collection.webp"
                  alt="Girls Collection"
                  width={800}
                  height={1201}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-300 ease-out will-change-transform"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-250 ease-out" />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 9. NEW ARRIVALS / ALL PRODUCTS GRID */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Header & Simple Filter Tabs */}
          <Reveal duration={0.28} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs uppercase tracking-[0.18em] font-semibold text-[#FF7900] block">
                Featured Boutique Items
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#111111]">
                New Arrivals &amp; Popular Picks
              </h2>
            </div>

            {/* Simple Category Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1">
              <button
                onClick={() => setProductFilterTab('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.97] will-change-transform ${
                  productFilterTab === 'all'
                    ? 'bg-[#FF7900] text-white'
                    : 'bg-[#F5F5F5] text-[#111111] hover:bg-stone-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setProductFilterTab('women')}
                className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.97] will-change-transform ${
                  productFilterTab === 'women'
                    ? 'bg-[#FF7900] text-white'
                    : 'bg-[#F5F5F5] text-[#111111] hover:bg-stone-200'
                }`}
              >
                Women
              </button>
              <button
                onClick={() => setProductFilterTab('men')}
                className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.97] will-change-transform ${
                  productFilterTab === 'men'
                    ? 'bg-[#FF7900] text-white'
                    : 'bg-[#F5F5F5] text-[#111111] hover:bg-stone-200'
                }`}
              >
                Men
              </button>
              <button
                onClick={() => setProductFilterTab('boys')}
                className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.97] will-change-transform ${
                  productFilterTab === 'boys'
                    ? 'bg-[#FF7900] text-white'
                    : 'bg-[#F5F5F5] text-[#111111] hover:bg-stone-200'
                }`}
              >
                Boys
              </button>
              <button
                onClick={() => setProductFilterTab('girls')}
                className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.97] will-change-transform ${
                  productFilterTab === 'girls'
                    ? 'bg-[#FF7900] text-white'
                    : 'bg-[#F5F5F5] text-[#111111] hover:bg-stone-200'
                }`}
              >
                Girls
              </button>
            </div>
          </Reveal>

          {/* Product Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product, index) => (
              <StaggerItem
                key={`${productFilterTab}-${product.id}`}
                index={index % 4}
                staggerStep={0.035}
                className="h-full"
              >
                <ProductCard
                  product={product}
                  whatsappNumber={settings.whatsappNumber}
                  onQuickView={onQuickView}
                />
              </StaggerItem>
            ))}
          </div>

          {/* View Full Catalog Button */}
          <Reveal delay={0.05} duration={0.28} className="mt-10 text-center">
            <button
              onClick={() => {
                setSelectedDepartment('all');
                setSelectedCategory('all');
                setActivePage('shop');
              }}
              onMouseEnter={() => prefetchPage('shop')}
              onTouchStart={() => prefetchPage('shop')}
              className="group bg-[#111111] hover:bg-black text-white text-xs font-semibold uppercase tracking-[0.12em] px-8 py-3 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform inline-flex items-center gap-2"
            >
              <span>VIEW FULL CATALOGUE</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1 group-active:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* QUICK WHATSAPP ORDER CALLOUT BANNER (ORANGE) */}
      <section className="bg-[#FF7900] text-white py-10 px-4 text-center">
        <Reveal duration={0.28} className="max-w-3xl mx-auto space-y-3">
          <h3 className="font-heading text-2xl sm:text-3xl font-bold">
            Order Easily on WhatsApp
          </h3>
          <p className="text-xs sm:text-sm text-white/90">
            Have questions about sizes, colors, or same-day delivery in Accra? Chat directly with our boutique assistant on WhatsApp.
          </p>
          <div className="pt-2">
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#111111] hover:bg-black text-white text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-xs inline-flex items-center gap-2 transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform shadow-sm"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>CHAT ON WHATSAPP NOW</span>
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
