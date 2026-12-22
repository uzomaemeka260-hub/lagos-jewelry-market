'use client';
import React from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, MessageSquare } from 'lucide-react';
import { useCart } from '@/lib/cart-context';

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeFromCart, totalItems, totalAmount } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-sm z-50 flex flex-col shadow-2xl"
        style={{ background: 'linear-gradient(180deg, #2d1b4e 0%, #1a0f2e 100%)', borderLeft: '2px solid #d4af37' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid rgba(212,175,55,0.3)' }}>
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4" style={{ color: '#d4af37' }} />
            <span className="text-sm font-black uppercase tracking-widest" style={{ color: '#f9e077' }}>
              My Basket
            </span>
            {totalItems > 0 && (
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full" style={{ background: '#d4af37', color: '#2d1b4e' }}>
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </span>
            )}
          </div>
          <button onClick={closeCart} className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition hover:opacity-80" style={{ background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.3)' }}>
            <X className="w-3.5 h-3.5" style={{ color: '#f9e077' }} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 opacity-60">
              <ShoppingBag className="w-10 h-10" style={{ color: '#d4af37' }} />
              <p className="text-xs font-bold uppercase tracking-widest text-center" style={{ color: '#f9e077' }}>Your basket is empty</p>
              <p className="text-[10px] text-pink-300 text-center">Browse items and tap "Add to Basket"</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-3 rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(212,175,55,0.2)' }}>
                {/* Image */}
                <img src={item.image_url} alt={item.name} className="w-14 h-14 rounded-lg object-cover shrink-0" style={{ border: '1px solid rgba(212,175,55,0.3)' }} />

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-white line-clamp-1">{item.name}</p>
                  <p className="text-[10px] mt-0.5" style={{ color: '#d4af37' }}>{item.sub_category}</p>
                  <p className="text-[10px] text-pink-300 mt-0.5">{item.vendors.store_name} · Stall {item.vendors.stall_number}</p>

                  <div className="flex items-center justify-between mt-2">
                    {/* Qty controls */}
                    <div className="flex items-center gap-1.5">
                      <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-5 h-5 rounded flex items-center justify-center cursor-pointer transition hover:opacity-80" style={{ background: 'rgba(212,175,55,0.2)', border: '1px solid rgba(212,175,55,0.3)' }}>
                        <Minus className="w-2.5 h-2.5" style={{ color: '#f9e077' }} />
                      </button>
                      <span className="text-xs font-black w-4 text-center text-white">{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-5 h-5 rounded flex items-center justify-center cursor-pointer transition hover:opacity-80" style={{ background: 'rgba(212,175,55,0.2)', border: '1px solid rgba(212,175,55,0.3)' }}>
                        <Plus className="w-2.5 h-2.5" style={{ color: '#f9e077' }} />
                      </button>
                    </div>

                    {/* Price + remove */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black" style={{ color: '#f9e077' }}>₦{(item.price * item.quantity).toLocaleString()}</span>
                      <button type="button" onClick={() => removeFromCart(item.id)} className="w-5 h-5 rounded flex items-center justify-center cursor-pointer transition hover:opacity-80" style={{ background: 'rgba(219,39,119,0.2)', border: '1px solid rgba(219,39,119,0.3)' }}>
                        <Trash2 className="w-2.5 h-2.5 text-pink-400" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-4 py-4 space-y-3" style={{ borderTop: '1px solid rgba(212,175,55,0.3)' }}>
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(249,224,119,0.7)' }}>Total</span>
              <span className="text-base font-black" style={{ color: '#f9e077' }}>₦{totalAmount.toLocaleString()}</span>
            </div>
            <p className="text-[10px] text-pink-300 text-center">Each item checks out separately via vendor WhatsApp</p>
            <button
              type="button"
              onClick={closeCart}
              className="w-full py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition hover:opacity-90 cursor-pointer flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(90deg, #d4af37, #f9e077)', color: '#2d1b4e' }}
            >
              <MessageSquare className="w-3.5 h-3.5" /> Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
