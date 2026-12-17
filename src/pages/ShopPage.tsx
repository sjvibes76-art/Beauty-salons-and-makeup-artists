import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { SHOP_PRODUCTS, ShopProduct, REQUIRED_NOTICES } from '../data/salonData';
import { SafeImage } from '../components/SafeImage';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { validateEmail } from '../utils/salonLogic';

const CATEGORIES = ['All', 'Hair Care', 'Skin Care', 'Makeup', 'Tools'] as const;

export function ShopPage() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProduct, setSelectedProduct] = useState<ShopProduct | null>(null);
  const [reqName, setReqName] = useState('');
  const [reqEmail, setReqEmail] = useState('');
  const [reqError, setReqError] = useState('');
  const [reqSuccess, setReqSuccess] = useState(false);

  const visibleProducts =
    category === 'All'
      ? SHOP_PRODUCTS
      : SHOP_PRODUCTS.filter((p) => p.category === category);

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqName.trim() || !validateEmail(reqEmail)) {
      setReqError('Please enter your name and valid email to hold this item in studio.');
      return;
    }
    setReqError('');
    setReqSuccess(true);
  };

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Breadcrumbs items={[{ label: 'Studio Shop' }]} />
          <div className="max-w-2xl space-y-3">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C2185B] font-medium">
              In-Salon Retail Showcase
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2B1B17]">
              Curated Beauty Shelf
            </h1>
            <p className="text-base text-[#7C6D68]">
              Explore the cruelty-free serums, lipsticks, and styling tools our artists use daily. Select any product to view benefits or request a studio pickup hold.
            </p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Product Categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#2B1B17] text-[#FBF4EE]'
                  : 'bg-[#F1E4D8] text-[#2F2421] hover:bg-[#EFD9C3]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="rounded-[14px] bg-white/80 border border-[#2B1B17]/10 overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#F1E4D8]">
                  <SafeImage
                    src={product.image}
                    alt={`${product.brand} ${product.name}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <p className="text-xs text-[#7C6D68]">
                    {product.brand} · {product.category} · {product.size}
                  </p>
                  <h2 className="font-display text-xl font-semibold text-[#2B1B17]">
                    {product.name}
                  </h2>
                  <p className="text-sm text-[#7C6D68] leading-relaxed">{product.description}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#2B1B17]/10 flex items-center justify-between gap-3">
                <span className="font-semibold text-lg text-[#2B1B17] tabular-nums">
                  ${product.priceUsd}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProduct(product);
                    setReqSuccess(false);
                    setReqError('');
                  }}
                  className="px-4 py-2 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-xs font-medium cursor-pointer"
                >
                  Ask in Salon / Request
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Product Detail + Request Modal */}
      {selectedProduct &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.name}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-[100] bg-[#1A100D]/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-[14px] bg-[#FBF4EE] p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#F1E4D8] flex items-center justify-center text-[#2B1B17] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-5 aspect-[4/3] rounded-[14px] overflow-hidden bg-[#F1E4D8]">
                  <SafeImage
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 space-y-2">
                  <p className="text-xs text-[#7C6D68]">
                    {selectedProduct.brand} · {selectedProduct.size}
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#2B1B17]">
                    {selectedProduct.name}
                  </h2>
                  <p className="font-semibold text-xl text-[#C2185B] tabular-nums">
                    ${selectedProduct.priceUsd} (In-Studio Pickup)
                  </p>
                  <p className="text-sm text-[#7C6D68]">{selectedProduct.description}</p>
                  <ul className="text-xs text-[#2F2421] space-y-1 pt-1">
                    {selectedProduct.benefits.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#2B1B17]/10">
                {reqSuccess ? (
                  <div className="rounded-[14px] bg-[#E8DDF5]/65 p-4 flex items-start gap-2.5 text-sm text-[#2B1B17]">
                    <CheckCircle2 className="w-5 h-5 text-[#C2185B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Hold request saved for <strong>{selectedProduct.name}</strong> under {reqName}. Ask our front desk concierge at your next visit or call to confirm shelf stock.
                    </span>
                  </div>
                ) : (
                  <form onSubmit={handleRequestSubmit} noValidate className="space-y-3">
                    <p className="text-sm font-medium text-[#2B1B17] flex items-center gap-1.5">
                      <ShoppingBag className="w-4 h-4 text-[#C2185B]" aria-hidden="true" />
                      <span>Ask in Salon / Hold for Pickup</span>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        aria-label="Your name"
                        placeholder="Your full name"
                        value={reqName}
                        onChange={(e) => setReqName(e.target.value)}
                        className="px-3.5 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                      />
                      <input
                        type="email"
                        aria-label="Your email"
                        placeholder="you@example.com"
                        value={reqEmail}
                        onChange={(e) => setReqEmail(e.target.value)}
                        className="px-3.5 py-2.5 rounded-[14px] bg-white border border-[#2B1B17]/20 text-sm"
                      />
                    </div>
                    <p className="text-[11px] text-[#7C6D68]">{REQUIRED_NOTICES.formHealthNotice}</p>
                    {reqError && (
                      <p role="alert" className="text-xs text-[#C2185B] font-medium">
                        {reqError}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-[#C2185B] hover:bg-[#A0144A] text-white text-sm font-medium cursor-pointer"
                    >
                      Request Product Hold
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
