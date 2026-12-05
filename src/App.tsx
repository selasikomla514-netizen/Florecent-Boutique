/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BoutiqueSettings, CartItem, CustomerEnquiry, Department, NewsletterSubscriber, Product, Testimonial } from './types';
import { StorageService } from './services/storage';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { QuickSearchModal } from './components/QuickSearchModal';
import { AdminModal } from './components/AdminModal';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  // Navigation & Filter State
  const [activePage, setActivePage] = useState<string>('home');
  const [selectedDepartment, setSelectedDepartment] = useState<Department | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [shopSearchQuery, setShopSearchQuery] = useState<string>('');

  // Storage / Model State
  const [settings, setSettings] = useState<BoutiqueSettings>(() => StorageService.getSettings());
  const [products, setProducts] = useState<Product[]>(() => StorageService.getProducts());
  const [cartItems, setCartItems] = useState<CartItem[]>(() => StorageService.getCart());
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>(() => StorageService.getEnquiries());
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>(() => StorageService.getSubscribers());
  const [testimonials] = useState<Testimonial[]>(() => StorageService.getTestimonials());

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null);

  // Sync Cart changes
  const handleAddToCart = (product: Product, size: string, color: string, quantity: number) => {
    const cartItemId = `${product.id}_${size}_${color}`;
    const existingIndex = cartItems.findIndex((item) => item.id === cartItemId);
    let updated: CartItem[];

    if (existingIndex > -1) {
      updated = [...cartItems];
      updated[existingIndex].quantity += quantity;
    } else {
      updated = [
        ...cartItems,
        {
          id: cartItemId,
          product,
          selectedSize: size,
          selectedColor: color,
          quantity,
        },
      ];
    }
    setCartItems(updated);
    StorageService.saveCart(updated);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    const updated = cartItems
      .map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter((item): item is CartItem => item !== null);

    setCartItems(updated);
    StorageService.saveCart(updated);
  };

  const handleRemoveCartItem = (id: string) => {
    const updated = cartItems.filter((item) => item.id !== id);
    setCartItems(updated);
    StorageService.saveCart(updated);
  };

  const handleClearCart = () => {
    setCartItems([]);
    StorageService.saveCart([]);
  };

  // Admin Actions
  const handleSaveSettings = (newSettings: BoutiqueSettings) => {
    setSettings(newSettings);
    StorageService.saveSettings(newSettings);
  };

  const handleSaveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    StorageService.saveProducts(newProducts);
  };

  const handleMarkEnquiryReviewed = (id: string) => {
    StorageService.markEnquiryReviewed(id);
    setEnquiries(StorageService.getEnquiries());
  };

  const handleResetData = () => {
    StorageService.resetAllData();
    setSettings(StorageService.getSettings());
    setProducts(StorageService.getProducts());
    setEnquiries(StorageService.getEnquiries());
    setSubscribers(StorageService.getSubscribers());
  };

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900 font-sans">
      {/* Top Header & Sticky Navigation */}
      <Header
        settings={settings}
        activePage={activePage}
        setActivePage={(page) => {
          setActivePage(page);
          if (page !== 'shop') {
            setShopSearchQuery('');
          }
        }}
        selectedDepartment={selectedDepartment}
        setSelectedDepartment={setSelectedDepartment}
        setSelectedCategory={setSelectedCategory}
        cartCount={totalCartCount}
        openCart={() => setIsCartOpen(true)}
        openSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Content Pages */}
      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {activePage === 'home' && (
              <HomePage
                settings={settings}
                products={products}
                testimonials={testimonials}
                setActivePage={setActivePage}
                setSelectedDepartment={setSelectedDepartment}
                setSelectedCategory={setSelectedCategory}
                onQuickView={(p) => setActiveProductModal(p)}
              />
            )}

            {activePage === 'shop' && (
              <ShopPage
                products={products}
                selectedDepartment={selectedDepartment}
                setSelectedDepartment={setSelectedDepartment}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                whatsappNumber={settings.whatsappNumber}
                onQuickView={(p) => setActiveProductModal(p)}
                initialSearchQuery={shopSearchQuery}
              />
            )}

            {activePage === 'about' && (
              <AboutPage
                settings={settings}
                setActivePage={setActivePage}
              />
            )}

            {activePage === 'contact' && (
              <ContactPage
                settings={settings}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer
        settings={settings}
        setActivePage={setActivePage}
        setSelectedDepartment={setSelectedDepartment}
        setSelectedCategory={setSelectedCategory}
        openAdminModal={() => {
          // Refresh enquiries & subscribers
          setEnquiries(StorageService.getEnquiries());
          setSubscribers(StorageService.getSubscribers());
          setIsAdminOpen(true);
        }}
      />

      {/* Floating WhatsApp Quick Ordering Concierge */}
      <FloatingWhatsApp whatsappNumber={settings.whatsappNumber} />

      {/* Slide-over Order Basket */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        whatsappNumber={settings.whatsappNumber}
      />

      {/* Quick Search Modal */}
      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        onSelectProduct={(p) => setActiveProductModal(p)}
        onNavigateToCatalog={(query) => {
          setShopSearchQuery(query);
          setActivePage('shop');
        }}
      />

      {/* Product Detail & Contiguous Purchase Modal */}
      <ProductDetailModal
        product={activeProductModal}
        onClose={() => setActiveProductModal(null)}
        onAddToCart={handleAddToCart}
        whatsappNumber={settings.whatsappNumber}
        allProducts={products}
        onSelectProduct={(p) => setActiveProductModal(p)}
      />

      {/* Boutique Owner CMS & Administration Modal */}
      <AdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        settings={settings}
        onSaveSettings={handleSaveSettings}
        products={products}
        onSaveProducts={handleSaveProducts}
        enquiries={enquiries}
        onMarkEnquiryReviewed={handleMarkEnquiryReviewed}
        subscribers={subscribers}
        onResetData={handleResetData}
      />
    </div>
    </MotionConfig>
  );
}
