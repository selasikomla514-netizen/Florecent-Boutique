import React, { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BoutiqueSettings, Department, Product, Testimonial } from '../types';
import { ProductCard } from '../components/ProductCard';
import { ImageReveal, Reveal, StaggerItem } from '../components/Reveal';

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
          <Reveal immediate duration={0.65} yOffset={16} className="text-center mb-6 sm:mb-8">
            <h2 className="font-heading text-xl sm:text-2xl font-bold uppercase tracking-[0.12em] text-[#111111]">
              Shop by Department
            </h2>
            <p className="text-xs text-[#777777] mt-1 tracking-wide">
              Select a category to browse our boutique collection
            </p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {/* Category: Women */}
            <StaggerItem index={0} staggerStep={0.09} immediate>
              <button
                onClick={() => navigateToDepartment('women')}
                className="w-full group bg-white p-4 rounded-sm border border-stone-200 hover:border-[#FF7900] hover:-translate-y-1 hover:shadow-[0_12px_26px_-10px_rgba(17,17,17,0.12)] text-center transition-all duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.99]"
              >
                <div className="aspect-[3/4] bg-[#F5F5F5] rounded-xs overflow-hidden mb-3">
                  <img
                    src="/src/assets/images/dept_women_collection_1794388902457.jpg"
                    alt="Women"
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                  />
                </div>
                <span className="font-semibold text-sm text-[#111111] group-hover:text-[#FF7900] uppercase tracking-[0.1em] block transition-colors duration-250">
                  Women
                </span>
                <span className="text-xs text-[#777777] inline-block transition-transform duration-300 group-hover:translate-x-0.5">
                  View Collection &rarr;
                </span>
              </button>
            </StaggerItem>

            {/* Category: Men */}
            <StaggerItem index={1} staggerStep={0.09} immediate>
              <button
                onClick={() => navigateToDepartment('men')}
                className="w-full group bg-white p-4 rounded-sm border border-stone-200 hover:border-[#FF7900] hover:-translate-y-1 hover:shadow-[0_12px_26px_-10px_rgba(17,17,17,0.12)] text-center transition-all duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.99]"
              >
                <div className="aspect-[3/4] bg-[#F5F5F5] rounded-xs overflow-hidden mb-3">
                  <img
                    src="/src/assets/images/dept_men_collection_1794388903880.jpg"
                    alt="Men"
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                  />
                </div>
                <span className="font-semibold text-sm text-[#111111] group-hover:text-[#FF7900] uppercase tracking-[0.1em] block transition-colors duration-250">
                  Men
                </span>
                <span className="text-xs text-[#777777] inline-block transition-transform duration-300 group-hover:translate-x-0.5">
                  View Collection &rarr;
                </span>
              </button>
            </StaggerItem>

            {/* Category: Boys */}
            <StaggerItem index={2} staggerStep={0.09} immediate>
              <button
                onClick={() => navigateToDepartment('boys')}
                className="w-full group bg-white p-4 rounded-sm border border-stone-200 hover:border-[#FF7900] hover:-translate-y-1 hover:shadow-[0_12px_26px_-10px_rgba(17,17,17,0.12)] text-center transition-all duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.99]"
              >
                <div className="aspect-[3/4] bg-[#F5F5F5] rounded-xs overflow-hidden mb-3">
                  <img
                    src="/src/assets/images/dept_kids_collection_1794388903939.jpg"
                    alt="Boys"
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                  />
                </div>
                <span className="font-semibold text-sm text-[#111111] group-hover:text-[#FF7900] uppercase tracking-[0.1em] block transition-colors duration-250">
                  Boys
                </span>
                <span className="text-xs text-[#777777] inline-block transition-transform duration-300 group-hover:translate-x-0.5">
                  View Collection &rarr;
                </span>
              </button>
            </StaggerItem>

            {/* Category: Girls */}
            <StaggerItem index={3} staggerStep={0.09} immediate>
              <button
                onClick={() => navigateToDepartment('girls')}
                className="w-full group bg-white p-4 rounded-sm border border-stone-200 hover:border-[#FF7900] hover:-translate-y-1 hover:shadow-[0_12px_26px_-10px_rgba(17,17,17,0.12)] text-center transition-all duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.99]"
              >
                <div className="aspect-[3/4] bg-[#F5F5F5] rounded-xs overflow-hidden mb-3">
                  <img
                    src="/src/assets/images/dept_girls_collection_1795234996159.jpg"
                    alt="Girls"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                  />
                </div>
                <span className="font-semibold text-sm text-[#111111] group-hover:text-[#FF7900] uppercase tracking-[0.1em] block transition-colors duration-250">
                  Girls
                </span>
                <span className="text-xs text-[#777777] inline-block transition-transform duration-300 group-hover:translate-x-0.5">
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
            <ImageReveal delay={0.08} duration={0.9}>
              <div className="aspect-[4/3] rounded-xs overflow-hidden bg-black/10 group">
                <img
                  src="/src/assets/images/hero_fashion_campaign_1794388902856.jpg"
                  alt="Women Fashion Collection"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                />
              </div>
            </ImageReveal>

            {/* Text side */}
            <Reveal delay={0.14} duration={0.75} className="space-y-4">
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
                  className="bg-[#111111] hover:bg-black text-white text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-xs transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
                >
                  SHOP NOW
                </button>
                <button
                  onClick={() => navigateToCategory('women', 'dresses')}
                  className="bg-white hover:bg-stone-100 text-[#FF7900] text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-xs transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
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
            <Reveal delay={0.1} duration={0.75} className="space-y-3 order-2 md:order-1">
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
                  className="bg-[#111111] hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-[0.12em] px-5 py-2.5 rounded-xs transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
                >
                  VIEW LOOKBOOK
                </button>
              </div>
            </Reveal>

            {/* Image Right */}
            <ImageReveal delay={0.08} duration={0.85} className="order-1 md:order-2">
              <div className="aspect-[4/3] rounded-xs overflow-hidden bg-[#F5F5F5] group">
                <img
                  src="/src/assets/images/regenerated_image_1795263328186.jpg"
                  alt="Women Shoes"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                />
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
            <ImageReveal delay={0.08} duration={0.85}>
              <div className="aspect-[4/3] rounded-xs overflow-hidden bg-white group">
                <img
                  src="/src/assets/images/lookbook_couture_showcase_1794388904907.jpg"
                  alt="Women Handbags"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                />
              </div>
            </ImageReveal>

            {/* Text Right */}
            <Reveal delay={0.14} duration={0.75} className="space-y-3">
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
                  className="bg-[#FF7900] hover:bg-[#E66D00] text-white text-xs font-semibold uppercase tracking-[0.12em] px-5 py-2.5 rounded-xs transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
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
            <Reveal delay={0.1} duration={0.75} className="space-y-3 order-2 md:order-1">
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
                  className="bg-[#111111] hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-[0.12em] px-5 py-2.5 rounded-xs transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
                >
                  VIEW LOOKBOOK
                </button>
              </div>
            </Reveal>

            {/* Image Right */}
            <ImageReveal delay={0.08} duration={0.85} className="order-1 md:order-2">
              <div className="aspect-[4/3] rounded-xs overflow-hidden bg-[#F5F5F5] group">
                <img
                  src="/src/assets/images/dept_men_collection_1794388903880.jpg"
                  alt="Men Fashion"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                />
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
            <ImageReveal delay={0.08} duration={0.85}>
              <div className="aspect-[4/3] rounded-xs overflow-hidden bg-white group">
                <img
                  src="/src/assets/images/dept_kids_collection_1794388903939.jpg"
                  alt="Boys Collection"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                />
              </div>
            </ImageReveal>

            {/* Text Right */}
            <Reveal delay={0.14} duration={0.75} className="space-y-3">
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
                  className="bg-[#111111] hover:bg-stone-800 text-white text-xs font-semibold uppercase tracking-[0.12em] px-5 py-2.5 rounded-xs transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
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
            <Reveal delay={0.1} duration={0.75} className="space-y-3 order-2 md:order-1">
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
                  className="bg-[#FF7900] hover:bg-[#E66D00] text-white text-xs font-semibold uppercase tracking-[0.12em] px-5 py-2.5 rounded-xs transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
                >
                  VIEW LOOKBOOK
                </button>
              </div>
            </Reveal>

            {/* Image Right */}
            <ImageReveal delay={0.08} duration={0.85} className="order-1 md:order-2">
              <div className="aspect-[4/3] rounded-xs overflow-hidden bg-[#F5F5F5] group">
                <img
                  src="/src/assets/images/dept_girls_collection_1795234996159.jpg"
                  alt="Girls Collection"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 9. NEW ARRIVALS / ALL PRODUCTS GRID */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Header & Simple Filter Tabs */}
          <Reveal duration={0.65} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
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
                className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-all duration-250 active:scale-[0.97] ${
                  productFilterTab === 'all'
                    ? 'bg-[#FF7900] text-white'
                    : 'bg-[#F5F5F5] text-[#111111] hover:bg-stone-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setProductFilterTab('women')}
                className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-all duration-250 active:scale-[0.97] ${
                  productFilterTab === 'women'
                    ? 'bg-[#FF7900] text-white'
                    : 'bg-[#F5F5F5] text-[#111111] hover:bg-stone-200'
                }`}
              >
                Women
              </button>
              <button
                onClick={() => setProductFilterTab('men')}
                className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-all duration-250 active:scale-[0.97] ${
                  productFilterTab === 'men'
                    ? 'bg-[#FF7900] text-white'
                    : 'bg-[#F5F5F5] text-[#111111] hover:bg-stone-200'
                }`}
              >
                Men
              </button>
              <button
                onClick={() => setProductFilterTab('boys')}
                className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-all duration-250 active:scale-[0.97] ${
                  productFilterTab === 'boys'
                    ? 'bg-[#FF7900] text-white'
                    : 'bg-[#F5F5F5] text-[#111111] hover:bg-stone-200'
                }`}
              >
                Boys
              </button>
              <button
                onClick={() => setProductFilterTab('girls')}
                className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-all duration-250 active:scale-[0.97] ${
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
                staggerStep={0.08}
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
          <Reveal delay={0.1} duration={0.6} className="mt-10 text-center">
            <button
              onClick={() => {
                setSelectedDepartment('all');
                setSelectedCategory('all');
                setActivePage('shop');
              }}
              className="group bg-[#111111] hover:bg-black text-white text-xs font-semibold uppercase tracking-[0.12em] px-8 py-3 rounded-xs transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] inline-flex items-center gap-2"
            >
              <span>VIEW FULL CATALOGUE</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* QUICK WHATSAPP ORDER CALLOUT BANNER (ORANGE) */}
      <section className="bg-[#FF7900] text-white py-10 px-4 text-center">
        <Reveal duration={0.7} className="max-w-3xl mx-auto space-y-3">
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
              className="bg-[#111111] hover:bg-black text-white text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 rounded-xs inline-flex items-center gap-2 transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] shadow-sm"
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
