'use client';
import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart-context';

export default function CartButton() {
  const { totalItems, openCart } = useCart();

  return (
    <button
      type="button"
      onClick={openCart}
      className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition hover:opacity-80 cursor-pointer shrink-0"
      style={{ background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.4)' }}
    >
      <ShoppingBag className="w-4 h-4" style={{ color: '#f9e077' }} />
      <span className="text-xs font-bold" style={{ color: '#f9e077' }}>Basket</span>
      {totalItems > 0 && (
        <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full text-[9px] font-black flex items-center justify-center"
          style={{ background: '#db2777', color: '#fff' }}>
          {totalItems > 9 ? '9+' : totalItems}
        </span>
      )}
    </button>
  );
}
