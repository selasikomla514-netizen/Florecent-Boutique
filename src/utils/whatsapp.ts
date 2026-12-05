import { CartItem, Product } from '../types';

export function formatGHS(amount: number): string {
  return `GH₵${amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function cleanPhoneNumber(phone: string): string {
  // Remove non-digit characters
  return phone.replace(/[^0-9]/g, '');
}

const AVAILABILITY_WHATSAPP_IDS = new Set([
  'prod-b-13',
  'prod-b-14',
  'prod-b-15',
  'prod-b-16',
  'prod-g-03',
  'prod-g-04',
  'prod-g-05',
  'prod-g-06',
  'prod-g-07',
  'prod-g-08',
  'prod-g-09',
  'prod-g-10',
  'prod-g-11',
  'prod-g-12',
  'prod-g-13',
  'prod-g-14',
  'prod-g-15',
  'prod-g-16',
  'prod-g-17',
  'prod-g-18',
]);

const DIRECT_ORDER_WHATSAPP_IDS = new Set([
  'prod-b-03',
  'prod-b-04',
  'prod-b-05',
  'prod-b-06',
  'prod-b-07',
  'prod-b-08',
  'prod-b-09',
  'prod-b-10',
  'prod-b-11',
  'prod-b-12',
]);

export function generateProductCardWhatsAppUrl(
  product: Product,
  whatsappNumber: string
): string {
  const cleanPhone = cleanPhoneNumber(whatsappNumber);
  if (product.isStartingPrice) {
    const message = `Hello, I am interested in the ${product.name}. I see the starting price is GHC ${product.price}. Please share the available styles and their prices.`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }
  if (AVAILABILITY_WHATSAPP_IDS.has(product.id)) {
    const message = `Hello, I would like to order the ${product.name}. The listed price is GHC ${product.price}. Please provide more details on availability and ordering.`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }
  const useDirectOrderTemplate =
    DIRECT_ORDER_WHATSAPP_IDS.has(product.id) ||
    (product.department !== 'boys' &&
      product.department !== 'girls' &&
      (product.category === 'shoes' ||
        product.categories?.includes('shoes'))) ||
    product.category === 'bags' ||
    product.categories?.includes('bags') ||
    product.category === 'suits' ||
    product.categories?.includes('suits') ||
    product.category === 'accessories' ||
    product.categories?.includes('accessories') ||
    product.category === 'polo-casual-tops' ||
    product.categories?.includes('polo-casual-tops') ||
    product.category === 'shirts-overshirts' ||
    product.categories?.includes('shirts-overshirts') ||
    product.category === 'trousers-denim' ||
    product.categories?.includes('trousers-denim') ||
    product.category === 'shoes-footwear' ||
    product.categories?.includes('shoes-footwear') ||
    product.category === 'sandals-slides' ||
    product.categories?.includes('sandals-slides') ||
    product.category === 'boots-dress-shoes' ||
    product.categories?.includes('boots-dress-shoes') ||
    product.category === 'suits-formalwear' ||
    product.categories?.includes('suits-formalwear');
  const message = useDirectOrderTemplate
    ? `Hello, I would like to order the ${product.name}. The listed price is GHC ${product.price}. Please let me know how to proceed with my order.`
    : `Hello, I am interested in ordering the ${product.name}. The listed price is GHC ${product.price}. Please let me know how I can proceed with my order.`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function generateSingleProductWhatsAppUrl(
  product: Product,
  size: string,
  color: string,
  quantity: number,
  whatsappNumber: string
): string {
  const cleanPhone = cleanPhoneNumber(whatsappNumber);
  if (product.isStartingPrice) {
    const message = `Hello, I am interested in the ${product.name} (Size: ${size || 'Standard'}, Colour/Style: ${color || 'Default'}, Qty: ${quantity}). I see the starting price is GHC ${product.price}. Please share the available styles and their prices.`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }
  const message = `Hello Florecent Boutique, I would like to order the following item:

• Product: ${product.name}
• Department: ${product.department.toUpperCase()}
• Price: ${formatGHS(product.price)}
• Size: ${size || 'Standard'}
• Colour: ${color || 'Default'}
• Quantity: ${quantity}
• Total: ${formatGHS(product.price * quantity)}
• Product ID: ${product.id}

Please confirm availability and delivery arrangements in Accra / Ghana. Thank you!`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function generateCartWhatsAppUrl(
  items: CartItem[],
  subtotal: number,
  whatsappNumber: string,
  customerNotes?: string
): string {
  const cleanPhone = cleanPhoneNumber(whatsappNumber);
  
  const itemLines = items
    .map((item, index) => {
      const lineTotal = item.product.price * item.quantity;
      return `${index + 1}. ${item.product.name}
   - Size: ${item.selectedSize}
   - Colour: ${item.selectedColor}
   - Quantity: ${item.quantity} × ${formatGHS(item.product.price)} = ${formatGHS(lineTotal)}`;
    })
    .join('\n\n');

  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const message = `Hello Florecent Boutique, I would like to place an order from your online catalogue:

${itemLines}

━━━━━━━━━━━━━━━━━━━━━━━━━━
Total Items: ${totalItemsCount}
Estimated Subtotal: ${formatGHS(subtotal)}
━━━━━━━━━━━━━━━━━━━━━━━━━━
${customerNotes ? `\nCustomer Notes / Delivery Area:\n${customerNotes}\n` : ''}
Please confirm availability and advise on payment (Mobile Money / Cash on Delivery) and dispatch timing.`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function generateGeneralInquiryWhatsAppUrl(
  whatsappNumber: string,
  topic: string = 'General Inquiry'
): string {
  const cleanPhone = cleanPhoneNumber(whatsappNumber);
  const message = `Hello Florecent Boutique! I am reaching out regarding ${topic}. Could you kindly assist me with your latest collection and availability?`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
