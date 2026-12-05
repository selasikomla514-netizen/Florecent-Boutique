import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, MessageCircle, ArrowRight } from 'lucide-react';
import { LookbookItem, Product } from '../types';
import { generateGeneralInquiryWhatsAppUrl } from '../utils/whatsapp';

interface LookbookPageProps {
  lookbookItems: LookbookItem[];
  allProducts: Product[];
  whatsappNumber: string;
  onSelectProduct: (product: Product) => void;
  setActivePage: (page: string) => void;
}

export const LookbookPage: React.FC<LookbookPageProps> = ({
  lookbookItems,
  allProducts,
  whatsappNumber,
  onSelectProduct,
}) => {
  const [selectedCollection, setSelectedCollection] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const collections = [
    { id: 'all', label: 'All Collections' },
    { id: "Women's Lookbook", label: "Women's Fashion" },
    { id: "Women's Bags", label: 'Luxury Bags' },
    { id: "Men's Lookbook", label: "Men's Sartorial" },
    { id: "Men's Shoes", label: "Men's Shoes" },
    { id: "Boys' Collection", label: "Boys' Collection" },
    { id: "Girls' Collection", label: "Girls' Collection" },
  ];

  const filteredItems = selectedCollection === 'all'
    ? lookbookItems
    : lookbookItems.filter((item) => item.collection === selectedCollection);

  const currentLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const getFeaturedProduct = (id?: string) => {
    if (!id) return null;
    return allProducts.find((p) => p.id === id);
  };

  return (
    <div className="bg-white min-h-[70vh] py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <div className="text-center mb-8">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#FF7900] block mb-1">
            Boutique Gallery
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-wider text-[#111111]">
            Fashion Lookbook
          </h1>
          <p className="text-xs text-[#777777] mt-1 max-w-lg mx-auto">
            Browse our visual lookbook collections and order directly on WhatsApp.
          </p>
        </div>

        {/* Collection Filter Buttons */}
        <div className="flex items-center justify-center gap-1.5 overflow-x-auto pb-2 mb-8">
          {collections.map((col) => (
            <button
              key={col.id}
              onClick={() => {
                setSelectedCollection(col.id);
                setLightboxIndex(null);
              }}
              className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-xs transition-colors whitespace-nowrap ${
                selectedCollection === col.id
                  ? 'bg-[#FF7900] text-white'
                  : 'bg-[#F5F5F5] text-[#111111] hover:bg-stone-200'
              }`}
            >
              {col.label}
            </button>
          ))}
        </div>

        {/* Lookbook Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="bg-white border border-stone-200 rounded-xs overflow-hidden cursor-pointer hover:border-[#FF7900] transition-colors flex flex-col justify-between group"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F5F5F5]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                />
              </div>

              <div className="p-4 space-y-2">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#FF7900]">
                  {item.collection}
                </span>
                <h3 className="font-semibold text-sm text-[#111111] group-hover:text-[#FF7900] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#777777] line-clamp-2">
                  {item.caption}
                </p>
                <div className="pt-2">
                  <span className="text-xs font-semibold text-[#111111] group-hover:text-[#FF7900] flex items-center gap-1">
                    <span>View Look</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {currentLightboxItem && (
          <div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 text-white hover:text-[#FF7900] p-2"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white hover:text-[#FF7900] p-2"
              aria-label="Previous"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white hover:text-[#FF7900] p-2"
              aria-label="Next"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <div
              className="bg-white rounded-xs overflow-hidden max-w-3xl w-full flex flex-col md:flex-row max-h-[85vh] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="md:w-3/5 bg-black flex items-center justify-center">
                <img
                  src={currentLightboxItem.image}
                  alt={currentLightboxItem.title}
                  className="max-h-[60vh] md:max-h-[75vh] w-full object-contain"
                />
              </div>

              <div className="md:w-2/5 p-6 flex flex-col justify-between overflow-y-auto space-y-4">
                <div>
                  <span className="text-[10px] uppercase font-semibold text-[#FF7900] tracking-wider block mb-1">
                    {currentLightboxItem.collection}
                  </span>
                  <h2 className="text-lg font-bold text-[#111111]">
                    {currentLightboxItem.title}
                  </h2>
                  <p className="text-xs text-[#777777] mt-2 leading-relaxed">
                    {currentLightboxItem.caption}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-stone-200">
                  {currentLightboxItem.featuredProductId && (
                    (() => {
                      const featProduct = getFeaturedProduct(currentLightboxItem.featuredProductId);
                      if (!featProduct) return null;
                      return (
                        <div className="p-3 bg-[#F5F5F5] rounded-xs flex items-center justify-between text-xs">
                          <div>
                            <span className="text-[10px] text-[#FF7900] uppercase font-semibold block">
                              Related Product
                            </span>
                            <span className="font-semibold text-[#111111] line-clamp-1">{featProduct.name}</span>
                          </div>
                          <button
                            onClick={() => {
                              setLightboxIndex(null);
                              onSelectProduct(featProduct);
                            }}
                            className="bg-[#111111] text-white px-3 py-1 rounded-xs font-medium uppercase text-[10px] ml-2 shrink-0"
                          >
                            View
                          </button>
                        </div>
                      );
                    })()
                  )}

                  <a
                    href={generateGeneralInquiryWhatsAppUrl(
                      whatsappNumber,
                      `the look: "${currentLightboxItem.title}"`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#FF7900] hover:bg-[#E66D00] text-white text-xs font-semibold uppercase tracking-wider py-3 px-4 rounded-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
