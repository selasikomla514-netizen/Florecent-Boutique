export const loadShopPage = () =>
  import('../pages/ShopPage').then((m) => ({ default: m.ShopPage }));

export const loadAboutPage = () =>
  import('../pages/AboutPage').then((m) => ({ default: m.AboutPage }));

export const loadContactPage = () =>
  import('../pages/ContactPage').then((m) => ({ default: m.ContactPage }));

export const loadProductDetailModal = () =>
  import('../components/ProductDetailModal').then((m) => ({ default: m.ProductDetailModal }));

export const loadCartDrawer = () =>
  import('../components/CartDrawer').then((m) => ({ default: m.CartDrawer }));

export const loadQuickSearchModal = () =>
  import('../components/QuickSearchModal').then((m) => ({ default: m.QuickSearchModal }));

export const loadAdminModal = () =>
  import('../components/AdminModal').then((m) => ({ default: m.AdminModal }));

const prefetched = new Set<string>();

export function prefetchPage(page: string): void {
  if (prefetched.has(page)) return;
  prefetched.add(page);

  if (page === 'shop') {
    void loadShopPage();
  } else if (page === 'about') {
    void loadAboutPage();
  } else if (page === 'contact') {
    void loadContactPage();
  }
}

export function prefetchModal(modal: 'product' | 'cart' | 'search' | 'admin'): void {
  const key = `modal:${modal}`;
  if (prefetched.has(key)) return;
  prefetched.add(key);

  if (modal === 'product') void loadProductDetailModal();
  else if (modal === 'cart') void loadCartDrawer();
  else if (modal === 'search') void loadQuickSearchModal();
  else if (modal === 'admin') void loadAdminModal();
}
