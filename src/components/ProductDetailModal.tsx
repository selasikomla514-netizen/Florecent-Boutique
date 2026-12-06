import React, { useState, useEffect } from 'react';
import { X, MessageCircle, ShoppingBag, Check, Truck, ShieldCheck } from 'lucide-react';
import { Product } from '../types';
import { formatGHS, generateSingleProductWhatsAppUrl } from '../utils/whatsapp';
import { getImageDimensions } from '../data/imageDimensions';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
  whatsappNumber: string;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  whatsappNumber,
  allProducts,
  onSelectProduct,
}) => {
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);
  const [sizeError, setSizeError] = useState<boolean>(false);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.images[0] || '');
      setSelectedSize(product.sizes[0] || '');
      setSelectedColor(product.colors[0]?.name || '');
      setQuantity(1);
      setAddedSuccess(false);
      setSizeError(false);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [product]);

  if (!product) return null;

  const mainDims = getImageDimensions(selectedImage);

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 0) {
      setSizeError(true);
      return;
    }
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  const whatsappUrl = generateSingleProductWhatsAppUrl(
    product,
    selectedSize,
    selectedColor,
    quantity,
    whatsappNumber
  );

  const relatedProducts = allProducts
    .filter((p) => p.department === product.department && p.id !== product.id)
    .slice(0, 3);

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-3 sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative bg-white w-full max-w-3xl rounded-xs shadow-xl border border-stone-200 overflow-hidden my-auto max-h-[92vh] flex flex-col animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 p-1.5 text-stone-500 hover:text-black bg-[#F5F5F5] rounded-full transition-colors duration-200"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Content */}
        <div className="overflow-y-auto p-5 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Gallery */}
            <div className="space-y-3">
              <div className="aspect-[3/4] w-full bg-[#F5F5F5] rounded-xs overflow-hidden border border-stone-200">
                <img
                  src={selectedImage}
                  alt={product.name}
                  width={mainDims.width}
                  height={mainDims.height}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              {product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {product.images.map((img, idx) => {
                    const thumbDims = getImageDimensions(img);
                    return (
                      <button
                        key={idx}
                        onClick={() => setSelectedImage(img)}
                        className={`w-14 h-16 rounded-xs border overflow-hidden shrink-0 ${
                          selectedImage === img ? 'border-[#FF7900] ring-1 ring-[#FF7900]' : 'border-stone-200 opacity-70'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${product.name} view ${idx + 1}`}
                          width={thumbDims.width}
                          height={thumbDims.height}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="space-y-4 flex flex-col justify-between">
              <div>
                <span className="text-xs uppercase font-semibold text-[#FF7900] tracking-wider block">
                  {product.department} · {product.categoryLabel}
                </span>

                <h1 className="text-lg sm:text-xl font-bold text-[#111111] mt-1">
                  {product.name}
                </h1>

                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-xl font-bold text-[#111111]">
                    {product.isStartingPrice ? `From GHC ${product.price}` : formatGHS(product.price)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-xs text-[#777777] line-through">
                      {product.isStartingPrice ? `GHC ${product.originalPrice}` : formatGHS(product.originalPrice)}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-xs sm:text-sm text-[#777777] leading-relaxed">
                  {product.description}
                </p>

                {/* Color Selection */}
                {product.colors && product.colors.length > 0 && (
                  <div className="mt-4">
                    <label className="block text-xs font-semibold text-stone-800 uppercase mb-1.5">
                      Colour: <span className="text-[#FF7900] font-normal">{selectedColor}</span>
                    </label>
                    <div className="flex flex-wrap items-center gap-2">
                      {product.colors.map((c, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedColor(c.name)}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xs border text-xs transition-colors ${
                            selectedColor === c.name
                              ? 'border-[#FF7900] bg-orange-50 font-medium text-[#111111]'
                              : 'border-stone-200 bg-white text-stone-600'
                          }`}
                        >
                          <span className="w-3 h-3 rounded-full border border-stone-300" style={{ backgroundColor: c.hex }} />
                          <span>{c.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size Selection */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="mt-4">
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-xs font-semibold text-stone-800 uppercase">
                        Size: <span className="text-[#FF7900] font-normal">{selectedSize}</span>
                      </label>
                      <span className="text-[10px] text-stone-400">UK/GH Size</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {product.sizes.map((s, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setSelectedSize(s);
                            setSizeError(false);
                          }}
                          className={`px-3 py-1.5 text-xs font-medium rounded-xs border transition-colors ${
                            selectedSize === s
                              ? 'bg-[#111111] text-white border-[#111111]'
                              : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    {sizeError && (
                      <p className="text-xs text-rose-500 mt-1">Please select a size.</p>
                    )}
                  </div>
                )}

                {/* Quantity */}
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-xs font-semibold text-stone-800 uppercase">Quantity</span>
                  <div className="flex items-center border border-stone-200 rounded-xs bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-2.5 py-1 text-stone-600 hover:bg-stone-100"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-xs font-bold text-stone-900">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-2.5 py-1 text-stone-600 hover:bg-stone-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 space-y-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#FF7900] hover:bg-[#E66D00] text-white font-semibold text-xs uppercase tracking-[0.12em] py-3 px-4 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform flex items-center justify-center gap-2 shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>
                      ORDER VIA WHATSAPP ({product.isStartingPrice ? `From GHC ${product.price}` : formatGHS(product.price * quantity)})
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="w-full bg-[#111111] hover:bg-black text-white font-semibold text-xs uppercase tracking-[0.12em] py-3 px-4 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform flex items-center justify-center gap-2"
                  >
                    {addedSuccess ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Added to Order Basket</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to Order Basket</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Guarantees */}
                <div className="mt-4 pt-4 border-t border-stone-200 grid grid-cols-2 gap-3 text-[11px] text-[#777777]">
                  <div className="flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#FF7900]" />
                    <span>Accra same-day delivery</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FF7900]" />
                    <span>Authentic boutique wear</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-8 pt-6 border-t border-stone-200">
              <h3 className="text-xs uppercase font-bold text-[#111111] tracking-wider mb-3">
                More in this department
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {relatedProducts.map((rel) => {
                  const relDims = getImageDimensions(rel.images[0]);
                  return (
                  <div
                    key={rel.id}
                    onClick={() => onSelectProduct(rel)}
                    className="flex items-center gap-2.5 p-2 bg-[#F5F5F5] rounded-xs cursor-pointer hover:border-[#FF7900] border border-transparent transition-colors duration-200"
                  >
                    <img
                      src={rel.images[0]}
                      alt={rel.name}
                      width={relDims.width}
                      height={relDims.height}
                      loading="lazy"
                      decoding="async"
                      className="w-10 h-12 object-cover rounded-xs"
                    />
                    <div className="overflow-hidden">
                      <span className="text-xs font-semibold text-[#111111] truncate block">{rel.name}</span>
                      <span className="text-xs font-bold text-[#FF7900]">{formatGHS(rel.price)}</span>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
