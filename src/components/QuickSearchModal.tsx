import React, { useState, useMemo } from 'react';
import { X, Search } from 'lucide-react';
import { Product } from '../types';
import { formatGHS } from '../utils/whatsapp';
import { getImageDimensions } from '../data/imageDimensions';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onNavigateToCatalog: (query: string) => void;
}

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
  onNavigateToCatalog,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const term = searchTerm.toLowerCase();
    return products.filter((p) => {
      const matchName = p.name.toLowerCase().includes(term);
      const matchDept = p.department.toLowerCase().includes(term);
      const matchCat = p.categoryLabel.toLowerCase().includes(term);
      const matchDesc = p.description.toLowerCase().includes(term);
      return matchName || matchDept || matchCat || matchDesc;
    });
  }, [searchTerm, products]);

  if (!isOpen) return null;

  const popular = ['Dresses', 'Shoes', 'Bags', 'Shirts', 'Suits', 'Chinos'];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-start justify-center pt-16 px-4 pb-6 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative bg-white w-full max-w-2xl rounded-xs shadow-xl border border-stone-200 overflow-hidden animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="p-4 border-b border-stone-200 flex items-center gap-3 bg-[#F5F5F5]">
          <Search className="w-5 h-5 text-[#FF7900] shrink-0" />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search dresses, blazers, shoes, bags..."
            className="w-full text-sm text-[#111111] placeholder-stone-400 bg-transparent focus:outline-none"
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="text-stone-400 hover:text-black">
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs font-semibold text-stone-500 hover:text-black uppercase"
          >
            Close
          </button>
        </div>

        {/* Quick Tags */}
        <div className="px-4 py-2 border-b border-stone-100 flex items-center gap-2 overflow-x-auto text-xs bg-white">
          <span className="text-[#777777]">Popular:</span>
          {popular.map((tag) => (
            <button
              key={tag}
              onClick={() => setSearchTerm(tag)}
              className="text-[#111111] hover:text-[#FF7900] bg-[#F5F5F5] px-2.5 py-0.5 rounded-xs"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="p-4 max-h-[60vh] overflow-y-auto">
          {searchTerm.trim() === '' ? (
            <p className="text-center text-xs text-[#777777] py-6">
              Type to search items across Women, Men, Boys, and Girls.
            </p>
          ) : filteredProducts.length === 0 ? (
            <p className="text-center text-xs text-[#777777] py-6">
              No products found matching &quot;{searchTerm}&quot;
            </p>
          ) : (
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs pb-2 border-b border-stone-100">
                <span className="text-[#777777]">{filteredProducts.length} items found</span>
                <button
                  onClick={() => {
                    onNavigateToCatalog(searchTerm);
                    onClose();
                  }}
                  className="text-xs font-semibold text-[#FF7900] hover:underline"
                >
                  View in full catalog &rarr;
                </button>
              </div>

              {filteredProducts.map((p) => {
                const { width, height } = getImageDimensions(p.images[0]);
                return (
                <div
                  key={p.id}
                  onClick={() => {
                    onSelectProduct(p);
                    onClose();
                  }}
                  className="flex items-center justify-between p-2.5 hover:bg-[#F5F5F5] rounded-xs cursor-pointer transition-colors duration-200"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      width={width}
                      height={height}
                      loading="lazy"
                      decoding="async"
                      className="w-10 h-12 object-cover rounded-xs"
                    />
                    <div>
                      <span className="text-[10px] text-[#FF7900] uppercase font-semibold block">
                        {p.department} · {p.categoryLabel}
                      </span>
                      <h4 className="text-xs font-medium text-[#111111]">{p.name}</h4>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#111111]">{formatGHS(p.price)}</span>
                </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
