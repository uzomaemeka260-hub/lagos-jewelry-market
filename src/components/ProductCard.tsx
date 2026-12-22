'use client';
import React, { useState } from 'react';
import { ShoppingBag, ArrowLeft, MessageSquare } from 'lucide-react';
import { useCart } from '@/lib/cart-context';

interface ProductCardProps {
  item: {
    id: string;
    name: string;
    sub_category: string;
    price: number | string;
    image_url: string;
    vendors: {
      store_name: string;
      stall_number: string;
      whatsapp_number: string;
    };
  };
  onImageClick?: () => void;
}

export default function ProductCard({ item, onImageClick }: ProductCardProps) {
  const { items, addToCart, openCart } = useCart();
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');

  const unitPrice = typeof item.price === 'string' ? parseFloat(item.price) : item.price;
  const cartItem = items.find((i) => i.id === item.id);
  const quantity = cartItem?.quantity ?? 0;
  const totalPrice = unitPrice * (quantity || 1);

  const handleAddToBasket = () => {
    addToCart({ ...item, price: unitPrice });
    openCart();
  };

  const handleWhatsAppCheckoutRedirect = (e: React.FormEvent) => {
    e.preventDefault();

    const orderMessage =
      `🇳🇬 *LAGOS JEWELRY MARKET - NEW ORDER*

Hello *${item.vendors.store_name}*, I want to purchase an item from your stall directory:

📍 *Stall Number:* ${item.vendors.stall_number}
💎 *Jewelry Item:* ${item.name}
📦 *Classification:* ${item.sub_category}
🔢 *Quantity Selected:* ${quantity} pcs
💰 *Unit Price:* ₦${unitPrice.toLocaleString()}
──────────────────
💵 *TOTAL AMOUNT:* ₦${(unitPrice * quantity).toLocaleString()}

👤 *Customer Name:* ${customerName}
🚚 *Delivery Address:* ${address}

📷 *Product Reference Photo:*
${item.image_url}

_Please confirm availability and send your bank account details for final payment transfer._`;

    const encodedText = encodeURIComponent(orderMessage);
    const whatsappUrl = `https://wa.me/${item.vendors.whatsapp_number}?text=${encodedText}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setCheckoutMode(false);
  };

  return (
    <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition duration-200 flex flex-col justify-between p-4 min-h-[420px]">
      {!checkoutMode ? (
        <>
          <div className="relative aspect-square w-full bg-neutral-100 rounded-xl overflow-hidden cursor-zoom-in" onClick={onImageClick}>
            <img src={item.image_url} alt={item.name} className="w-full h-full object-cover hover:scale-105 transition duration-300" loading="lazy" />
            <span className="absolute top-2 left-2 bg-neutral-900/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
              {item.sub_category}
            </span>
            <span className="absolute bottom-2 right-2 bg-black/50 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-md">🔍 Tap to zoom</span>
            {quantity > 0 && (
              <span className="absolute top-2 right-2 w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center" style={{ background: '#db2777', color: '#fff' }}>
                {quantity}
              </span>
            )}
          </div>

          <div className="mt-4 flex-grow flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-sm text-neutral-800 line-clamp-1">{item.name}</h3>
              <p className="text-xs text-neutral-400 mt-0.5">Stall: {item.vendors.stall_number} ({item.vendors.store_name})</p>
            </div>
            <div className="mt-2 text-base font-black text-neutral-900">₦{unitPrice.toLocaleString()}</div>
          </div>

          {quantity === 0 ? (
            <button type="button" onClick={handleAddToBasket} className="mt-4 w-full bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs">
              <ShoppingBag className="w-3.5 h-3.5" /> Add to Basket
            </button>
          ) : (
            <div className="mt-4 flex gap-2">
              <button type="button" onClick={handleAddToBasket} className="flex-1 bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs">
                <ShoppingBag className="w-3.5 h-3.5" /> Add to Basket ({quantity})
              </button>
              <button type="button" onClick={() => setCheckoutMode(true)} className="flex-1 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs">
                Checkout
              </button>
            </div>
          )}
        </>
      ) : (
        <form onSubmit={handleWhatsAppCheckoutRedirect} className="space-y-3 text-left h-full flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b pb-2 mb-2">
              <h4 className="font-bold text-xs text-neutral-700 uppercase tracking-wider">Order Hand-Off</h4>
              <button type="button" onClick={() => setCheckoutMode(false)} className="text-xs text-red-500 font-bold flex items-center gap-0.5 cursor-pointer border-0 bg-transparent">
                <ArrowLeft className="w-3 h-3" /> Cancel
              </button>
            </div>
            <p className="text-[11px] font-semibold text-neutral-600 bg-neutral-50 border border-neutral-200 p-2 rounded-lg mb-2">
              Order Subtotal: {quantity}x {item.name} (₦{(unitPrice * quantity).toLocaleString()})
            </p>
            <div className="space-y-2">
              <div>
                <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-1">Your Name</label>
                <input type="text" placeholder="e.g. Blessing Okon" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="w-full px-2.5 py-1.5 border border-neutral-200 rounded-lg text-xs bg-neutral-50 focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-1">Delivery Address</label>
                <textarea placeholder="Provide full address details..." required rows={3} value={address} onChange={(e) => setAddress(e.target.value)} className="w-full px-2.5 py-1.5 border border-neutral-200 rounded-lg text-xs bg-neutral-50 focus:outline-none focus:border-amber-500 resize-none" />
              </div>
            </div>
          </div>
          <div className="pt-2 border-t border-neutral-100">
            <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs">
              <MessageSquare className="w-4 h-4" /> Send Order to Vendor WhatsApp
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
