import React, { useState } from 'react';
import { X, Plus, Edit2, Trash2, Save, RotateCcw, Mail, Users, Settings, Tag, ShieldCheck } from 'lucide-react';
import { BoutiqueSettings, CustomerEnquiry, Department, NewsletterSubscriber, Product } from '../types';
import { formatGHS } from '../utils/whatsapp';
import { getImageDimensions } from '../data/imageDimensions';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: BoutiqueSettings;
  onSaveSettings: (settings: BoutiqueSettings) => void;
  products: Product[];
  onSaveProducts: (products: Product[]) => void;
  enquiries: CustomerEnquiry[];
  onMarkEnquiryReviewed: (id: string) => void;
  subscribers: NewsletterSubscriber[];
  onResetData: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSaveSettings,
  products,
  onSaveProducts,
  enquiries,
  onMarkEnquiryReviewed,
  subscribers,
  onResetData,
}) => {
  const [activeTab, setActiveTab] = useState<'products' | 'settings' | 'inquiries' | 'subscribers'>('products');
  
  // Settings Form State
  const [currentSettings, setCurrentSettings] = useState<BoutiqueSettings>(settings);
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Product Editing State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  // Form fields for product
  const [formName, setFormName] = useState('');
  const [formDept, setFormDept] = useState<Department>('women');
  const [formCategory, setFormCategory] = useState('dresses');
  const [formCategoryLabel, setFormCategoryLabel] = useState("Women's Dresses");
  const [formPrice, setFormPrice] = useState<number>(500);
  const [formOriginalPrice, setFormOriginalPrice] = useState<number | undefined>();
  const [formImages, setFormImages] = useState<string>('');
  const [formDescription, setFormDescription] = useState('');
  const [formSizes, setFormSizes] = useState('');
  const [formColors, setFormColors] = useState('');
  const [formInStock, setFormInStock] = useState(true);
  const [formIsNewArrival, setFormIsNewArrival] = useState(false);
  const [formIsFeatured, setFormIsFeatured] = useState(false);

  if (!isOpen) return null;

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setIsCreatingNew(false);
    setFormName(p.name);
    setFormDept(p.department);
    setFormCategory(p.category);
    setFormCategoryLabel(p.categoryLabel);
    setFormPrice(p.price);
    setFormOriginalPrice(p.originalPrice);
    setFormImages(p.images.join('\n'));
    setFormDescription(p.description);
    setFormSizes(p.sizes.join(', '));
    setFormColors(p.colors.map(c => `${c.name}:${c.hex}`).join(', '));
    setFormInStock(p.inStock);
    setFormIsNewArrival(!!p.isNewArrival);
    setFormIsFeatured(!!p.isFeatured);
  };

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setIsCreatingNew(true);
    setFormName('');
    setFormDept('women');
    setFormCategory('dresses');
    setFormCategoryLabel("Women's Dresses");
    setFormPrice(450);
    setFormOriginalPrice(undefined);
    setFormImages('/images/dept-women-collection.webp');
    setFormDescription('Stylish boutique item crafted with high-grade fabric.');
    setFormSizes('S, M, L, XL');
    setFormColors('Black:#111111, Orange:#FF7900');
    setFormInStock(true);
    setFormIsNewArrival(true);
    setFormIsFeatured(true);
  };

  const handleSaveProductForm = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedImages = formImages.split('\n').map(s => s.trim()).filter(Boolean);
    const parsedSizes = formSizes.split(',').map(s => s.trim()).filter(Boolean);
    const parsedColors = formColors.split(',').map(pair => {
      const [name, hex] = pair.split(':').map(s => s.trim());
      return { name: name || 'Color', hex: hex || '#111111' };
    }).filter(Boolean);

    if (isCreatingNew) {
      const newProduct: Product = {
        id: `prod-${formDept[0]}-${Date.now().toString().slice(-4)}`,
        name: formName,
        department: formDept,
        category: formCategory,
        categoryLabel: formCategoryLabel,
        price: Number(formPrice),
        originalPrice: formOriginalPrice ? Number(formOriginalPrice) : undefined,
        images: parsedImages.length > 0 ? parsedImages : ['/images/dept-women-collection.webp'],
        description: formDescription,
        details: ['High-quality boutique wear', 'Available for nationwide delivery in Ghana'],
        sizes: parsedSizes.length > 0 ? parsedSizes : ['Standard'],
        colors: parsedColors.length > 0 ? parsedColors : [{ name: 'Black', hex: '#111111' }],
        inStock: formInStock,
        isNewArrival: formIsNewArrival,
        isFeatured: formIsFeatured,
      };
      onSaveProducts([newProduct, ...products]);
    } else if (editingProduct) {
      const updated = products.map(p => {
        if (p.id === editingProduct.id) {
          return {
            ...p,
            name: formName,
            department: formDept,
            category: formCategory,
            categoryLabel: formCategoryLabel,
            price: Number(formPrice),
            originalPrice: formOriginalPrice ? Number(formOriginalPrice) : undefined,
            images: parsedImages,
            description: formDescription,
            sizes: parsedSizes,
            colors: parsedColors,
            inStock: formInStock,
            isNewArrival: formIsNewArrival,
            isFeatured: formIsFeatured,
          };
        }
        return p;
      });
      onSaveProducts(updated);
    }

    setEditingProduct(null);
    setIsCreatingNew(false);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Delete this product from the boutique catalogue?')) {
      onSaveProducts(products.filter(p => p.id !== id));
      if (editingProduct?.id === id) {
        setEditingProduct(null);
      }
    }
  };

  const handleSaveSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(currentSettings);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-3 sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative bg-white w-full max-w-4xl rounded-xs shadow-xl border border-stone-200 overflow-hidden my-auto max-h-[92vh] flex flex-col animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#111111] text-white flex items-center justify-between border-b-2 border-[#FF7900]">
          <span className="font-bold text-sm uppercase tracking-wider">
            Boutique Owner Portal / CMS
          </span>
          <button onClick={onClose} className="text-stone-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-stone-200 bg-[#F5F5F5] px-4 gap-4 text-xs font-semibold uppercase">
          <button
            onClick={() => setActiveTab('products')}
            className={`py-3 border-b-2 flex items-center gap-1.5 transition-colors ${
              activeTab === 'products'
                ? 'border-[#FF7900] text-[#FF7900]'
                : 'border-transparent text-stone-600 hover:text-black'
            }`}
          >
            <Tag className="w-4 h-4" />
            <span>Products ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`py-3 border-b-2 flex items-center gap-1.5 transition-colors ${
              activeTab === 'settings'
                ? 'border-[#FF7900] text-[#FF7900]'
                : 'border-transparent text-stone-600 hover:text-black'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>WhatsApp &amp; Details</span>
          </button>

          <button
            onClick={() => setActiveTab('inquiries')}
            className={`py-3 border-b-2 flex items-center gap-1.5 transition-colors ${
              activeTab === 'inquiries'
                ? 'border-[#FF7900] text-[#FF7900]'
                : 'border-transparent text-stone-600 hover:text-black'
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>Enquiries ({enquiries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('subscribers')}
            className={`py-3 border-b-2 flex items-center gap-1.5 transition-colors ${
              activeTab === 'subscribers'
                ? 'border-[#FF7900] text-[#FF7900]'
                : 'border-transparent text-stone-600 hover:text-black'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Subscribers ({subscribers.length})</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {/* TAB 1: PRODUCTS */}
          {activeTab === 'products' && (
            <div>
              {!editingProduct && !isCreatingNew ? (
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                      Inventory Management
                    </h3>
                    <button
                      onClick={handleOpenCreate}
                      className="bg-[#FF7900] hover:bg-[#E66D00] text-white text-xs font-semibold px-4 py-2 rounded-xs flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Product</span>
                    </button>
                  </div>

                  <div className="border border-stone-200 rounded-xs overflow-hidden">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#F5F5F5] text-stone-700 font-semibold">
                        <tr>
                          <th className="py-2.5 px-3">Image</th>
                          <th className="py-2.5 px-3">Name</th>
                          <th className="py-2.5 px-3">Dept</th>
                          <th className="py-2.5 px-3">Price</th>
                          <th className="py-2.5 px-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200">
                        {products.map((p) => {
                          const { width, height } = getImageDimensions(p.images[0]);
                          return (
                          <tr key={p.id} className="hover:bg-[#F5F5F5]">
                            <td className="py-2 px-3">
                              <img
                                src={p.images[0]}
                                alt={p.name}
                                width={width}
                                height={height}
                                loading="lazy"
                                decoding="async"
                                className="w-8 h-10 object-cover rounded-xs"
                              />
                            </td>
                            <td className="py-2 px-3 font-medium text-[#111111] max-w-xs truncate">
                              {p.name}
                            </td>
                            <td className="py-2 px-3 uppercase text-[11px] text-[#777777]">
                              {p.department}
                            </td>
                            <td className="py-2 px-3 font-semibold text-[#111111]">
                              {formatGHS(p.price)}
                            </td>
                            <td className="py-2 px-3 text-right space-x-2">
                              <button
                                onClick={() => handleOpenEdit(p)}
                                className="text-stone-600 hover:text-[#FF7900]"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(p.id)}
                                className="text-stone-400 hover:text-rose-600"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSaveProductForm} className="space-y-4 max-w-2xl mx-auto text-xs">
                  <div className="flex justify-between items-center pb-2 border-b border-stone-200">
                    <h3 className="font-bold text-sm text-[#111111]">
                      {isCreatingNew ? 'Add Product' : `Edit: ${editingProduct?.name}`}
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(null);
                        setIsCreatingNew(false);
                      }}
                      className="text-stone-500 hover:text-black font-semibold uppercase"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold uppercase mb-1">Product Name</label>
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full p-2 border border-stone-300 rounded-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold uppercase mb-1">Department</label>
                      <select
                        value={formDept}
                        onChange={(e) => {
                          const val = e.target.value as Department;
                          setFormDept(val);
                          if (val === 'women') setFormCategory('dresses');
                          else if (val === 'men') setFormCategory('shirts');
                          else setFormCategory('clothing');
                        }}
                        className="w-full p-2 border border-stone-300 rounded-xs bg-white"
                      >
                        <option value="women">Women</option>
                        <option value="men">Men</option>
                        <option value="boys">Boys</option>
                        <option value="girls">Girls</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold uppercase mb-1">Price (GH₵)</label>
                      <input
                        type="number"
                        required
                        value={formPrice}
                        onChange={(e) => setFormPrice(Number(e.target.value))}
                        className="w-full p-2 border border-stone-300 rounded-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold uppercase mb-1">Original Price (GH₵)</label>
                      <input
                        type="number"
                        value={formOriginalPrice || ''}
                        onChange={(e) => setFormOriginalPrice(e.target.value ? Number(e.target.value) : undefined)}
                        placeholder="Optional sale strike"
                        className="w-full p-2 border border-stone-300 rounded-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold uppercase mb-1">Image URLs (one per line)</label>
                    <textarea
                      rows={2}
                      required
                      value={formImages}
                      onChange={(e) => setFormImages(e.target.value)}
                      className="w-full p-2 border border-stone-300 rounded-xs font-mono"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold uppercase mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={formDescription}
                      onChange={(e) => setFormDescription(e.target.value)}
                      className="w-full p-2 border border-stone-300 rounded-xs"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold uppercase mb-1">Sizes (comma separated)</label>
                      <input
                        type="text"
                        value={formSizes}
                        onChange={(e) => setFormSizes(e.target.value)}
                        placeholder="S, M, L, XL"
                        className="w-full p-2 border border-stone-300 rounded-xs"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold uppercase mb-1">Colors (Name:#HEX)</label>
                      <input
                        type="text"
                        value={formColors}
                        onChange={(e) => setFormColors(e.target.value)}
                        placeholder="Black:#111111, Orange:#FF7900"
                        className="w-full p-2 border border-stone-300 rounded-xs font-mono"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-3 border-t border-stone-200">
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#FF7900] hover:bg-[#E66D00] text-white rounded-xs font-semibold uppercase tracking-wider"
                    >
                      Save Product
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 2: SETTINGS */}
          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettingsSubmit} className="space-y-4 max-w-2xl text-xs">
              <h3 className="font-bold text-sm text-[#111111] uppercase">
                Boutique Contact &amp; WhatsApp Configuration
              </h3>

              {settingsSaved && (
                <p className="p-2.5 bg-emerald-50 text-emerald-800 rounded-xs flex items-center gap-1.5 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Settings updated successfully!</span>
                </p>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold uppercase mb-1">WhatsApp Number (e.g. 233549247650)</label>
                  <input
                    type="text"
                    value={currentSettings.whatsappNumber}
                    onChange={(e) => setCurrentSettings({ ...currentSettings, whatsappNumber: e.target.value })}
                    className="w-full p-2 border border-stone-300 rounded-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={currentSettings.phone}
                    onChange={(e) => setCurrentSettings({ ...currentSettings, phone: e.target.value })}
                    className="w-full p-2 border border-stone-300 rounded-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase mb-1">Official Email</label>
                  <input
                    type="email"
                    value={currentSettings.email}
                    onChange={(e) => setCurrentSettings({ ...currentSettings, email: e.target.value })}
                    className="w-full p-2 border border-stone-300 rounded-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold uppercase mb-1">Hours</label>
                  <input
                    type="text"
                    value={currentSettings.openingHours}
                    onChange={(e) => setCurrentSettings({ ...currentSettings, openingHours: e.target.value })}
                    className="w-full p-2 border border-stone-300 rounded-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold uppercase mb-1">Shop Address (Accra, Ghana)</label>
                <input
                  type="text"
                  value={currentSettings.address}
                  onChange={(e) => setCurrentSettings({ ...currentSettings, address: e.target.value })}
                  className="w-full p-2 border border-stone-300 rounded-xs"
                />
              </div>

              <div>
                <label className="block font-semibold uppercase mb-1">Top Announcement Message</label>
                <input
                  type="text"
                  value={currentSettings.announcement}
                  onChange={(e) => setCurrentSettings({ ...currentSettings, announcement: e.target.value })}
                  className="w-full p-2 border border-stone-300 rounded-xs"
                />
              </div>

              <div className="pt-4 flex justify-between items-center border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Reset boutique data to initial defaults?')) {
                      onResetData();
                      onClose();
                    }
                  }}
                  className="text-xs text-rose-600 hover:underline flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>

                <button
                  type="submit"
                  className="px-5 py-2 bg-[#FF7900] hover:bg-[#E66D00] text-white font-semibold uppercase tracking-wider rounded-xs flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Settings</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: INQUIRIES */}
          {activeTab === 'inquiries' && (
            <div className="text-xs">
              <h3 className="font-bold text-sm text-[#111111] uppercase mb-3">
                Customer Enquiries ({enquiries.length})
              </h3>
              {enquiries.length === 0 ? (
                <p className="text-[#777777] py-6 text-center">No enquiries received yet.</p>
              ) : (
                <div className="space-y-3">
                  {enquiries.map((enq) => (
                    <div key={enq.id} className="p-3 bg-[#F5F5F5] rounded-xs border border-stone-200">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-bold text-[#111111]">{enq.fullName}</span>
                          <span className="text-[#777777] ml-2">({enq.email} · {enq.phone})</span>
                        </div>
                        {enq.status === 'new' && (
                          <button
                            onClick={() => onMarkEnquiryReviewed(enq.id)}
                            className="text-[10px] bg-[#FF7900] text-white px-2 py-0.5 rounded-xs"
                          >
                            Mark Reviewed
                          </button>
                        )}
                      </div>
                      <p className="font-semibold text-stone-800 mt-1">Subject: {enq.subject}</p>
                      <p className="text-[#777777] mt-1 bg-white p-2 rounded-xs border border-stone-200">
                        {enq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: SUBSCRIBERS */}
          {activeTab === 'subscribers' && (
            <div className="text-xs">
              <h3 className="font-bold text-sm text-[#111111] uppercase mb-3">
                Newsletter Subscribers ({subscribers.length})
              </h3>
              {subscribers.length === 0 ? (
                <p className="text-[#777777] py-6 text-center">No subscribers yet.</p>
              ) : (
                <div className="border border-stone-200 rounded-xs overflow-hidden max-w-lg">
                  <table className="w-full text-left">
                    <thead className="bg-[#F5F5F5] font-semibold text-stone-700">
                      <tr>
                        <th className="py-2 px-3">#</th>
                        <th className="py-2 px-3">Email</th>
                        <th className="py-2 px-3">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {subscribers.map((sub, i) => (
                        <tr key={i}>
                          <td className="py-1.5 px-3 text-[#777777]">{i + 1}</td>
                          <td className="py-1.5 px-3 font-medium text-[#111111]">{sub.email}</td>
                          <td className="py-1.5 px-3 text-[#777777]">{new Date(sub.subscribedAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
