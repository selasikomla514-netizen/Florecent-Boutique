import { INITIAL_LOOKBOOK, INITIAL_PRODUCTS, INITIAL_SETTINGS, INITIAL_TESTIMONIALS } from '../data/initialData';
import { BoutiqueSettings, CartItem, CustomerEnquiry, LookbookItem, NewsletterSubscriber, Product, Testimonial } from '../types';

const STORAGE_KEYS = {
  SETTINGS: 'florecent_settings_v1',
  PRODUCTS: 'florecent_products_v1',
  LOOKBOOK: 'florecent_lookbook_v1',
  CART: 'florecent_cart_v1',
  ENQUIRIES: 'florecent_enquiries_v1',
  SUBSCRIBERS: 'florecent_subscribers_v1',
  TESTIMONIALS: 'florecent_testimonials_v1',
};

const DELETED_PRODUCT_IDS = new Set([
  'prod-w-01',
  'prod-w-02',
  'prod-w-03',
  'prod-w-04',
  'prod-w-05',
  'prod-m-01',
  'prod-m-02',
  'prod-m-03',
  'prod-m-04',
  'prod-m-05',
  'prod-m-06',
  'prod-b-01',
  'prod-b-02',
  'prod-g-01',
  'prod-g-02',
]);

const DELETED_PRODUCT_NAMES = new Set([
  'Aurelia Draped Silk & Brocade Evening Gown',
  'Palazzo Double-Breasted Ivory Tuxedo Suit',
  'Sovereign Travertine Grain Calfskin Handbag',
  'Athena Sculpted Pointed Slingback Stilettos',
  'Luminary Hammered 18K Gold Cuff & Ring Set',
  'Diplomat Bespoke Wool-Silk Blazer',
  'Savile Row French-Cuff Dress Shirt',
  'Florentine Double Monkstrap Leather Shoes',
  'Mercerized Cotton Luxury Knit Polo',
  'Tailored Stretch-Cotton Chinos & Selvedge Denims',
  'Artisanal Hand-Stitched Leather Slides & Sandals',
  'Junior Gentleman Herringbone Tweed Blazer & Trouser Set',
  "Classic Boy's Hand-Burnished Leather Oxford Brogues",
  'Petite Princess Tiered Chantilly Lace Dress',
  'Ballerina Pearl-Strap Patent Leather Mary Janes',
]);

const LEGACY_SRC_IMAGE_MAP: Record<string, string> = {
  '/src/assets/images/dept_women_collection_1794388902457.jpg': '/images/dept-women-collection.webp',
  '/src/assets/images/hero_fashion_campaign_1794388902856.jpg': '/images/dept-women-collection.webp',
  '/src/assets/images/dept_men_collection_1794388903880.jpg': '/images/dept-men-collection.webp',
  '/src/assets/images/dept_kids_collection_1794388903939.jpg': '/images/dept-boys-collection.webp',
  '/src/assets/images/dept_girls_collection_1795234996159.jpg': '/images/dept-girls-collection.webp',
  '/src/assets/images/regenerated_image_1795263328186.jpg': '/images/women-shoes-showcase.webp',
  '/src/assets/images/lookbook_couture_showcase_1794388904907.jpg': '/images/women-bags-showcase.webp',
};

function normalizeImages(images: string[], fallbackImages?: string[]): string[] {
  const mapped = images.map((src) => LEGACY_SRC_IMAGE_MAP[src] || src);
  const hasStaleAsset = mapped.some(
    (src) => src.startsWith('/assets/aistudio/') || src.startsWith('/src/assets/images/')
  );
  if (hasStaleAsset && fallbackImages && fallbackImages.length > 0) {
    return fallbackImages;
  }
  return mapped.filter(
    (src) => !src.startsWith('/assets/aistudio/') && !src.startsWith('/src/assets/images/')
  );
}

export const StorageService = {
  getSettings(): BoutiqueSettings {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Failed to load settings from storage', e);
    }
    return INITIAL_SETTINGS;
  },

  saveSettings(settings: BoutiqueSettings): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings to storage', e);
    }
  },

  getProducts(): Product[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (data) {
        const parsed: Product[] = JSON.parse(data);
        const deleteMigrationKey = 'florecent_delete_4_kids_v19';
        const menMigrationKey = 'florecent_reorganize_kids_v18';
        const webpMigrationKey = 'florecent_webp_images_v20';
        if (
          !localStorage.getItem(deleteMigrationKey) ||
          !localStorage.getItem(menMigrationKey) ||
          !localStorage.getItem(webpMigrationKey)
        ) {
          const initialById = new Map(INITIAL_PRODUCTS.map((p) => [p.id, p]));
          const filtered = parsed
            .filter((p) => !DELETED_PRODUCT_IDS.has(p.id) && !DELETED_PRODUCT_NAMES.has(p.name))
            .map((p) => {
              const seed = initialById.get(p.id);
              if (!seed) {
                const normalized = normalizeImages(p.images);
                return {
                  ...p,
                  images: normalized.length > 0 ? normalized : ['/images/dept-women-collection.webp'],
                };
              }
              return {
                ...p,
                images: seed.images,
                category: seed.category,
                categoryLabel: seed.categoryLabel,
                categories: seed.categories,
                lookbookCollection: seed.lookbookCollection,
              };
            });
          const existingIds = new Set(filtered.map((p) => p.id));
          const missingInitial = INITIAL_PRODUCTS.filter((p) => !existingIds.has(p.id));
          const merged = [...filtered, ...missingInitial];
          localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(merged));
          localStorage.setItem(deleteMigrationKey, 'true');
          localStorage.setItem(menMigrationKey, 'true');
          localStorage.setItem(webpMigrationKey, 'true');
          return merged;
        }
        return parsed.filter(
          (p) => !DELETED_PRODUCT_IDS.has(p.id) && !DELETED_PRODUCT_NAMES.has(p.name)
        );
      }
    } catch (e) {
      console.warn('Failed to load products from storage', e);
    }
    return INITIAL_PRODUCTS;
  },

  saveProducts(products: Product[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.error('Failed to save products to storage', e);
    }
  },

  getLookbook(): LookbookItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LOOKBOOK);
      if (data) {
        const parsed: LookbookItem[] = JSON.parse(data);
        return parsed.filter(
          (item) => !item.featuredProductId || !DELETED_PRODUCT_IDS.has(item.featuredProductId)
        );
      }
    } catch (e) {
      console.warn('Failed to load lookbook from storage', e);
    }
    return INITIAL_LOOKBOOK;
  },

  saveLookbook(items: LookbookItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.LOOKBOOK, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save lookbook', e);
    }
  },

  getCart(): CartItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CART);
      if (data) {
        const initialById = new Map(INITIAL_PRODUCTS.map((p) => [p.id, p]));
        const parsed: CartItem[] = JSON.parse(data);
        return parsed
          .filter(
            (item) =>
              !DELETED_PRODUCT_IDS.has(item.product.id) &&
              !DELETED_PRODUCT_NAMES.has(item.product.name)
          )
          .map((item) => {
            const seed = initialById.get(item.product.id);
            const normalized = normalizeImages(item.product.images, seed?.images);
            if (normalized.length === 0) return item;
            return {
              ...item,
              product: { ...item.product, images: normalized },
            };
          });
      }
    } catch (e) {
      console.warn('Failed to load cart', e);
    }
    return [];
  },

  saveCart(cart: CartItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart', e);
    }
  },

  getEnquiries(): CustomerEnquiry[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ENQUIRIES);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Failed to load enquiries', e);
    }
    return [];
  },

  addEnquiry(enquiry: Omit<CustomerEnquiry, 'id' | 'createdAt' | 'status'>): CustomerEnquiry {
    const list = this.getEnquiries();
    const newEnquiry: CustomerEnquiry = {
      ...enquiry,
      id: `enq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    list.unshift(newEnquiry);
    try {
      localStorage.setItem(STORAGE_KEYS.ENQUIRIES, JSON.stringify(list));
    } catch (e) {
      console.error('Failed to save enquiry', e);
    }
    return newEnquiry;
  },

  markEnquiryReviewed(id: string): void {
    const list = this.getEnquiries().map((item) =>
      item.id === id ? { ...item, status: 'reviewed' as const } : item
    );
    try {
      localStorage.setItem(STORAGE_KEYS.ENQUIRIES, JSON.stringify(list));
    } catch (e) {
      console.error('Failed to update enquiry status', e);
    }
  },

  getSubscribers(): NewsletterSubscriber[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SUBSCRIBERS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Failed to load subscribers', e);
    }
    return [];
  },

  addSubscriber(email: string): boolean {
    const list = this.getSubscribers();
    const exists = list.some((item) => item.email.toLowerCase() === email.toLowerCase());
    if (exists) return false;
    list.unshift({ email, subscribedAt: new Date().toISOString() });
    try {
      localStorage.setItem(STORAGE_KEYS.SUBSCRIBERS, JSON.stringify(list));
    } catch (e) {
      console.error('Failed to save subscriber', e);
    }
    return true;
  },

  getTestimonials(): Testimonial[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TESTIMONIALS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('Failed to load testimonials', e);
    }
    return INITIAL_TESTIMONIALS;
  },

  resetAllData(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.SETTINGS);
      localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
      localStorage.removeItem(STORAGE_KEYS.LOOKBOOK);
      localStorage.removeItem(STORAGE_KEYS.ENQUIRIES);
      localStorage.removeItem(STORAGE_KEYS.SUBSCRIBERS);
    } catch (e) {
      console.error('Failed to reset storage', e);
    }
  },
};
