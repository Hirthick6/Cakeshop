"use client";

import { useCart } from "@/context/CartContext";
import { siteConfig, whatsappLink } from "@/lib/config";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    removeFromCart,
    updateQuantity,
    setIsCartOpen,
    clearCart,
  } = useCart();

  const [step, setStep] = useState<"cart" | "details">("cart");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  
  const [errors, setErrors] = useState<{ name?: string; phone?: string; location?: string }>({});

  const drawerRef = useRef<HTMLDivElement>(null);

  const closeCart = () => {
    setStep("cart");
    setErrors({});
    setIsCartOpen(false);
  };

  // Close drawer on escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setStep("cart");
        setErrors({});
        setIsCartOpen(false);
      }
    };
    if (isCartOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden"; // Prevent background scroll
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isCartOpen, setIsCartOpen]);

  // Click outside to close
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeCart();
    }
  };

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleProceedToDetails = () => {
    if (cartItems.length === 0) return;
    setStep("details");
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    const newErrors: { name?: string; phone?: string; location?: string } = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!phone.trim()) newErrors.phone = "Phone number is required";
    if (!location.trim()) newErrors.location = "Delivery/Pickup location is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    let orderList = "";
    cartItems.forEach((item) => {
      orderList += `- ${item.quantity}x ${item.name}\n`;
    });

    const message = `Hello ${siteConfig.name},\n\nI'd like to enquire about placing an order:\n\n` +
      `*Customer Details:*\n` +
      `- Name: ${name.trim()}\n` +
      `- Phone: ${phone.trim()}\n` +
      `- Location: ${location.trim()}\n` +
      (notes.trim() ? `- Notes: ${notes.trim()}\n` : "") +
      `\n*Order Details:*\n${orderList}\n` +
      `Please confirm availability, pricing, and collection/delivery details. Thank you!`;

    const whatsappUrl = whatsappLink(message);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    clearCart();
    closeCart();
    // Reset form fields
    setName("");
    setPhone("");
    setLocation("");
    setNotes("");
  };

  if (!isCartOpen) return null;

  return (
    <div
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[100] flex justify-end bg-black/55 backdrop-blur-sm animate-fade-in"
    >
      <div
        ref={drawerRef}
        className="w-full max-w-md h-full bg-white shadow-2xl flex flex-col animate-slide-in-right"
      >
        {/* Header */}
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {step === "details" ? (
              <button
                onClick={() => setStep("cart")}
                className="p-1 hover:bg-rose-glow rounded-full text-muted hover:text-foreground transition-colors mr-1"
                aria-label="Back to cart"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            ) : (
              <ShoppingBag className="w-5 h-5 text-primary" />
            )}
            <h2 className="font-serif text-xl font-bold text-foreground">
              {step === "details" ? "Checkout Information" : "Your Order"}
            </h2>
            {step === "cart" && (
              <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-0.5 rounded-full">
                {cartItems.reduce((a, b) => a + b.quantity, 0)}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-rose-glow rounded-full transition-colors text-muted hover:text-foreground"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {step === "cart" ? (
            cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6">
                <div className="w-20 h-20 rounded-full bg-cream flex items-center justify-center text-muted mb-4">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <p className="font-serif text-lg font-bold">Your cart is empty</p>
                <p className="text-sm text-muted mt-1 max-w-xs">
                  Browse our selection of premium cakes to add items to your celebration.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-6 px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded-full hover:brightness-110 transition-all shadow-sm cursor-pointer"
                >
                  Start Browsing
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 bg-cream/35 border border-border/60 rounded-xl relative group hover:border-primary/20 transition-all"
                >
                  {/* Image */}
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-border/80 bg-white flex-shrink-0 flex items-center justify-center p-1">
                    <Image
                      src={item.image_url}
                      alt={item.name}
                      fill
                      className="object-contain p-1"
                      sizes="64px"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 pr-4">
                    <h4 className="font-serif text-sm font-bold text-foreground truncate">
                      {item.name}
                    </h4>
                    <p className="text-xs text-muted mt-0.5 capitalize">{item.type}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-muted hover:text-rose-500 p-1 rounded transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="flex items-center border border-border rounded-lg bg-white mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-rose-glow rounded-l-lg transition-colors text-muted"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold select-none">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-rose-glow rounded-r-lg transition-colors text-muted"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )
          ) : (
            /* Details form step */
            <form onSubmit={handleCheckout} className="space-y-4 pt-1">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                  Name <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder="Your Full Name"
                  className={`w-full p-3 rounded-xl border ${
                    errors.name ? "border-red-400 bg-red-50/10 focus:ring-red-200" : "border-border bg-rose-glow/20 focus:ring-primary/20"
                  } text-sm focus:outline-none focus:ring-2`}
                />
                {errors.name && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                  Phone Number <span className="text-primary">*</span>
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                  }}
                  placeholder="e.g. +91 93421 32678"
                  className={`w-full p-3 rounded-xl border ${
                    errors.phone ? "border-red-400 bg-red-50/10 focus:ring-red-200" : "border-border bg-rose-glow/20 focus:ring-primary/20"
                  } text-sm focus:outline-none focus:ring-2`}
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                  Delivery / Collection Location <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    if (errors.location) setErrors((p) => ({ ...p, location: undefined }));
                  }}
                  placeholder="e.g. Coimbatore delivery address or pickup location"
                  className={`w-full p-3 rounded-xl border ${
                    errors.location ? "border-red-400 bg-red-50/10 focus:ring-red-200" : "border-border bg-rose-glow/20 focus:ring-primary/20"
                  } text-sm focus:outline-none focus:ring-2`}
                />
                {errors.location && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.location}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                  Order Details & Notes <span className="text-gray-400">(optional)</span>
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add any details, message on cake, sizes, timings, or customizations..."
                  rows={4}
                  className="w-full p-3 rounded-xl border border-border bg-rose-glow/20 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                />
              </div>

              {/* Collapsed Order Summary inside Form */}
              <div className="border border-border/80 rounded-xl p-3 bg-cream/20 mt-4">
                <h4 className="text-xs font-bold text-muted uppercase tracking-wider mb-2">Order Items</h4>
                <div className="max-h-24 overflow-y-auto space-y-1.5 text-xs">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex justify-between font-semibold text-foreground/80">
                      <span>{item.quantity}x {item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-border bg-rose-glow/20">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-semibold text-muted">Total Items</span>
              <span className="text-lg font-bold text-primary-dark">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </span>
            </div>

            {step === "cart" ? (
              <button
                onClick={handleProceedToDetails}
                className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-white text-base font-bold rounded-full hover:brightness-110 transition-all shadow-md cursor-pointer"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                onClick={handleCheckout}
                className="w-full flex items-center justify-center gap-2 py-4 bg-whatsapp text-white text-base font-bold rounded-full hover:brightness-110 transition-all shadow-md cursor-pointer"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Send Order on WhatsApp
              </button>
            )}
            <p className="text-[10px] text-center text-muted mt-2">
              All transactions are finalized via WhatsApp with our support team.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
