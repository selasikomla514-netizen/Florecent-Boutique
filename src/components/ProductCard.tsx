import React, { useState } from 'react';
import { MessageCircle, Eye } from 'lucide-react';
import { Product } from '../types';
import { formatGHS, generateProductCardWhatsAppUrl } from '../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  whatsappNumber: string;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  whatsappNumber,
  onQuickView,
}) => {
  const [imageError, setImageError] = useState(false);
  const mainImage = product.images[0];

  const quickWhatsAppUrl = generateProductCardWhatsAppUrl(
    product,
    whatsappNumber
  );

  return (
    <div className="flex flex-col h-full bg-white border border-stone-200 rounded-sm overflow-hidden hover:border-[#FF7900] hover:-translate-y-1 hover:shadow-[0_12px_28px_-10px_rgba(17,17,17,0.14)] transition-all duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] group">
      {/* Product Image */}
      <div
        onClick={() => onQuickView(product)}
        className="relative aspect-[3/4] w-full bg-[#F5F5F5] overflow-hidden cursor-pointer"
      >
        {!imageError && mainImage ? (
          <img
            src={mainImage}
            alt={product.name}
            onError={() => setImageError(true)}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center group-hover:scale-[1.05] transition-transform duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-stone-400">
            <span className="text-xs uppercase font-medium">{product.name}</span>
          </div>
        )}

        {/* New Arrival or Sale Tag */}
        {product.isNewArrival && (
          <span className="absolute top-2 left-2 bg-[#FF7900] text-white text-[10px] font-semibold uppercase tracking-[0.08em] px-2 py-0.5 rounded-xs transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
            New
          </span>
        )}
      </div>

      {/* Info & Pricing */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between gap-3 text-center sm:text-left">
        <div>
          <span className="text-[10.5px] text-[#777777] uppercase tracking-[0.09em] font-medium block">
            {product.categoryLabel}
          </span>
          <h3
            onClick={() => onQuickView(product)}
            className="font-sans font-medium text-[13.5px] leading-snug text-[#111111] hover:text-[#FF7900] transition-colors duration-250 mt-1 cursor-pointer line-clamp-2 min-h-[2.4rem]"
            title={product.name}
          >
            {product.name}
          </h3>
          <div className="mt-1.5 flex items-baseline justify-center sm:justify-start gap-2">
            <span className="font-semibold text-sm sm:text-[15px] text-[#111111]">
              {product.isStartingPrice ? `From GHC ${product.price}` : formatGHS(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-[#777777] line-through">
                {product.isStartingPrice ? `GHC ${product.originalPrice}` : formatGHS(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-100">
          <button
            onClick={() => onQuickView(product)}
            className="w-full bg-[#111111] hover:bg-stone-800 text-white text-[11px] font-medium py-2 px-2 rounded-xs flex items-center justify-center gap-1 transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] uppercase tracking-[0.08em]"
          >
            <Eye className="w-3 h-3" />
            <span>Details</span>
          </button>

          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#FF7900] hover:bg-[#E66D00] text-white text-[11px] font-medium py-2 px-2 rounded-xs flex items-center justify-center gap-1 transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] uppercase tracking-[0.08em]"
          >
            <MessageCircle className="w-3 h-3 fill-current" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
