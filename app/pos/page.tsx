"use client";

import { useState } from "react";
import { cn } from "@lib/utils";
import { ChevronLeft, CreditCard, Trash2 } from "lucide-react";
import Link from "next/link";

const products = Array.from({ length: 18 }).map((_, i) => ({
  id: i + 1,
  name: [
    "Espresso",
    "Latte",
    "Cappuccino",
    "Mocha",
    "Americano",
    "Macchiato",
    "Flat White",
    "Cold Brew",
    "Iced Latte",
  ][i % 9] + (i > 8 ? " "+(i-8) : ""),
  price: 2.5 + (i % 6) * 0.75,
}));

export default function POSPage() {
  const [cart, setCart] = useState<{ id: number; name: string; price: number; qty: number }[]>([]);

  function addToCart(p: { id: number; name: string; price: number }) {
    setCart((prev) => {
      const idx = prev.findIndex((x) => x.id === p.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [...prev, { ...p, qty: 1 }];
    });
  }
  function removeFromCart(id: number) {
    setCart((prev) => prev.filter((x) => x.id !== id));
  }
  function increment(id: number, delta: number) {
    setCart((prev) => prev.map((x) => (x.id === id ? { ...x, qty: Math.max(1, x.qty + delta) } : x)));
  }

  const subtotal = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="min-h-screen grid grid-rows-[64px_1fr]">
      <div className="flex items-center justify-between border-b border-white/10 px-4">
        <div className="flex items-center gap-3">
          <Link href="/" className="btn btn-ghost px-2" aria-label="Back to app">
            <ChevronLeft />
          </Link>
          <h1 className="text-lg font-semibold tracking-tight">Point of Sale</h1>
        </div>
        <div className="text-sm text-[var(--text-muted)]">Station: Front Register</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3">
        {/* Catalog */}
        <div className="lg:col-span-2 p-4 md:p-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {products.map((p) => (
              <button key={p.id} onClick={() => addToCart(p)} className="group rounded-md bg-white/5 hover:bg-white/10 transition p-3 text-left">
                <div className="aspect-square rounded-md bg-gradient-to-br from-brand-400/20 to-brand-600/10 mb-2" />
                <div className="text-sm font-medium group-hover:text-white">{p.name}</div>
                <div className="text-xs text-[var(--text-muted)]">${p.price.toFixed(2)}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Cart */}
        <div className="border-l border-white/10 bg-[var(--muted)]/40 p-4 md:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm text-[var(--text-muted)]">Current Order</h2>
            <button className="btn btn-ghost px-2 text-red-300" onClick={() => setCart([])}>
              <Trash2 size={16} className="mr-2" /> Clear
            </button>
          </div>
          <div className="space-y-2 max-h-[50vh] overflow-auto pr-1">
            {cart.length === 0 && (
              <div className="text-sm text-[var(--text-muted)]">No items yet. Tap a product to add.</div>
            )}
            {cart.map((x) => (
              <div key={x.id} className="flex items-center justify-between rounded-md bg-white/5 p-2">
                <div>
                  <div className="text-sm">{x.name}</div>
                  <div className="text-xs text-[var(--text-muted)]">${x.price.toFixed(2)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="btn btn-ghost px-2" onClick={() => increment(x.id, -1)} aria-label="Decrease">-</button>
                  <div className="w-8 text-center">{x.qty}</div>
                  <button className="btn btn-ghost px-2" onClick={() => increment(x.id, +1)} aria-label="Increase">+</button>
                  <div className="w-16 text-right">${(x.qty * x.price).toFixed(2)}</div>
                  <button className="btn btn-ghost px-2 text-red-300" onClick={() => removeFromCart(x.id)} aria-label="Remove">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="separator" />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-[var(--text-muted)]">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-[var(--text-muted)]">Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
            <div className="flex justify-between text-base font-semibold"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
          <button className="btn btn-primary w-full">
            <CreditCard className="mr-2" size={16} /> Charge ${total.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}
