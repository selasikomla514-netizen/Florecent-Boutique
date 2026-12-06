import React, { useState } from 'react';
import { X, Trash2, MessageCircle, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';
import { formatGHS, generateCartWhatsAppUrl } from '../utils/whatsapp';
import { getImageDimensions } from '../data/imageDimensions';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  whatsappNumber: string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  whatsappNumber,
}) => {
  const [deliveryNotes, setDeliveryNotes] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const whatsappCheckoutUrl = generateCartWhatsAppUrl(
    items,
    subtotal,
    whatsappNumber,
    deliveryNotes
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-black/60 animate-fade-in"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-xl flex flex-col justify-between animate-drawer-slide">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-[#F5F5F5]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#FF7900]" />
              <h2 className="font-bold text-sm uppercase tracking-wider text-[#111111]">
                Your Order Basket ({totalItemsCount})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-stone-500 hover:text-black"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <ShoppingBag className="w-12 h-12 text-stone-300 mb-3" />
                <p className="text-sm font-semibold text-[#111111]">Your basket is empty</p>
                <p className="text-xs text-[#777777] mt-1 mb-4">
                  Add items from Women, Men, Boys, or Girls to place an order.
                </p>
                <button
                  onClick={onClose}
                  className="bg-[#FF7900] text-white text-xs font-semibold uppercase px-5 py-2.5 rounded-xs"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center text-xs pb-1 border-b border-stone-100">
                  <span className="text-[#777777]">Selected Items</span>
                  <button
                    onClick={onClearCart}
                    className="text-stone-400 hover:text-rose-600 text-[11px]"
                  >
                    Clear All
                  </button>
                </div>

                <div className="space-y-3">
                  {items.map((item) => {
                    const imgSrc = item.product.images[0];
                    const { width, height } = getImageDimensions(imgSrc);
                    return (
                    <div
                      key={item.id}
                      className="flex gap-3 p-3 bg-[#F5F5F5] rounded-xs border border-stone-200"
                    >
                      <img
                        src={imgSrc}
                        alt={item.product.name}
                        width={width}
                        height={height}
                        loading="lazy"
                        decoding="async"
                        className="w-14 h-18 object-cover rounded-xs bg-white shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="text-xs font-bold text-[#111111] line-clamp-1">
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-stone-400 hover:text-rose-600 p-0.5"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#777777] mt-0.5">
                            Size: <span className="font-medium text-[#111111]">{item.selectedSize}</span> · Color: {item.selectedColor}
                          </p>
                        </div>

                        <div className="flex justify-between items-center pt-2">
                          <div className="flex items-center border border-stone-300 rounded-xs bg-white">
                            <button
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="px-2 py-0.5 text-stone-600 hover:bg-stone-100 text-xs"
                            >
                              -
                            </button>
                            <span className="px-2.5 text-xs font-bold text-stone-900">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="px-2 py-0.5 text-stone-600 hover:bg-stone-100 text-xs"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-xs font-bold text-[#111111]">
                            {formatGHS(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                  })}
                </div>

                {/* Delivery Note */}
                <div className="pt-2">
                  <label className="block text-xs font-semibold text-[#111111] uppercase mb-1">
                    Delivery Area / Neighborhood in Ghana
                  </label>
                  <textarea
                    rows={2}
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    placeholder="e.g. Osu, East Legon, Cantonments, or Kumasi delivery..."
                    className="w-full text-xs p-2.5 bg-[#F5F5F5] border border-stone-200 rounded-xs focus:bg-white focus:outline-none focus:border-[#FF7900] resize-none"
                  />
                </div>
              </>
            )}
          </div>

          {/* Footer Checkout */}
          {items.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-stone-200 bg-[#F5F5F5] space-y-3">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-stone-700">Subtotal</span>
                <span className="font-bold text-[#111111] text-sm">{formatGHS(subtotal)}</span>
              </div>

              <a
                href={whatsappCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#FF7900] hover:bg-[#E66D00] text-white font-semibold text-xs uppercase tracking-[0.12em] py-3 px-4 rounded-xs transition-[transform,background-color] duration-250 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:-translate-y-0.5 active:scale-[1.02] will-change-transform flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>CHECKOUT VIA WHATSAPP ({formatGHS(subtotal)})</span>
              </a>

              <button
                onClick={onClose}
                className="w-full text-center text-xs text-[#777777] hover:text-[#111111] font-medium"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
