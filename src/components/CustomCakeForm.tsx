"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, MessageCircle } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/config";

interface FormState {
  customerName: string;
  whatsappNumber: string;
  email: string;
  occasion: string;
  design: string;
  flavour: string;
  sizeOrWeight: string;
  servings: string;
  deliveryDate: string;
  deliveryLocation: string;
  instructions: string;
}

const INITIAL_STATE: FormState = {
  customerName: "",
  whatsappNumber: "",
  email: "",
  occasion: "Birthday",
  design: "Birthday Custom Cake",
  flavour: "Chocolate",
  sizeOrWeight: "1 kg",
  servings: "8–10 servings",
  deliveryDate: "",
  deliveryLocation: "Coimbatore",
  instructions: "",
};

const OCCASION_OPTIONS = [
  "Birthday",
  "Wedding",
  "Anniversary",
  "Baby Shower",
  "Graduation",
  "Party / Celebration",
  "Father's Day",
  "Mother's Day",
  "Valentine's Day",
  "Christmas / Festival",
  "Other",
];

const DESIGN_OPTIONS = [
  "Birthday Custom Cake",
  "Wedding Cake",
  "Anniversary Cake",
  "Kids Theme Cake",
  "Photo Cake",
  "Number Cake",
  "Baby Shower Cake",
  "Luxury Designer Cake",
  "Personalised Message Cake",
  "Heart / Vintage Ribbon Cake",
  "Other Custom Design",
];

const FLAVOUR_OPTIONS = [
  "Chocolate",
  "Vanilla",
  "Red Velvet",
  "Black Forest",
  "Butterscotch / Caramel Crunch",
  "Oreo",
  "Nutella",
  "Pistachio",
  "Mango",
  "Berries / Strawberry",
  "Tiramisu",
  "Dubai Chocolate",
  "Hazelnut",
  "Coconut",
  "Exotic Fruit",
  "Other",
];

const SIZE_OPTIONS = [
  "0.5 kg (Half kg)",
  "1 kg",
  "1.5 kg",
  "2 kg",
  "3 kg",
  "4 kg+",
  "Two-Tier Custom",
  "Three-Tier Custom",
  "Not sure yet",
];

export default function CustomCakeForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "opened" | "blocked">("idle");
  const [generatedUrl, setGeneratedUrl] = useState("");

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== "idle") setStatus("idle");
  };

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.customerName.trim()) nextErrors.customerName = "Please enter your name.";
    if (!form.whatsappNumber.trim() || form.whatsappNumber.replace(/\D/g, "").length < 10) {
      nextErrors.whatsappNumber = "Please enter a valid WhatsApp number (at least 10 digits).";
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.deliveryDate.trim()) nextErrors.deliveryDate = "Please choose your required delivery date.";
    if (!form.deliveryLocation.trim()) nextErrors.deliveryLocation = "Please enter your delivery location.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsappMessage = () => {
    const lines = [
      `Hello ${siteConfig.name},`,
      "",
      "I would like to place a *Custom Cake Enquiry*:",
      "",
      `• Customer Name: ${form.customerName.trim()}`,
      `• WhatsApp Number: ${form.whatsappNumber.trim()}`,
      form.email.trim() ? `• Email Address: ${form.email.trim()}` : null,
      `• Occasion: ${form.occasion}`,
      `• Preferred Cake Design: ${form.design}`,
      `• Flavour: ${form.flavour}`,
      `• Cake Size / Weight: ${form.sizeOrWeight}`,
      form.servings.trim() ? `• Number of Servings: ${form.servings.trim()}` : null,
      `• Required Delivery Date: ${form.deliveryDate}`,
      `• Delivery Location: ${form.deliveryLocation.trim()}`,
      form.instructions.trim() ? `• Custom Message / Instructions: ${form.instructions.trim()}` : null,
      "",
      "Please share design suggestions and availability. Thank you!",
    ].filter((line): line is string => line !== null);

    return lines.join("\n");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const url = whatsappLink(buildWhatsappMessage());
    setGeneratedUrl(url);

    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (win) {
      setStatus("opened");
    } else {
      setStatus("blocked");
    }
  };

  const inputClass = (hasError?: boolean) =>
    `w-full px-4 py-2.5 rounded-xl border text-sm bg-white transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? "border-red-400 focus:ring-red-200"
        : "border-border focus:border-primary focus:ring-primary/20"
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cc-name" className="block text-sm font-semibold text-foreground mb-1.5">
            Customer Name <span className="text-primary-dark">*</span>
          </label>
          <input
            id="cc-name"
            type="text"
            value={form.customerName}
            onChange={(e) => updateField("customerName", e.target.value)}
            placeholder="e.g. Priya Sundaram"
            className={inputClass(Boolean(errors.customerName))}
          />
          {errors.customerName && <p className="text-xs text-red-600 mt-1">{errors.customerName}</p>}
        </div>

        <div>
          <label htmlFor="cc-whatsapp" className="block text-sm font-semibold text-foreground mb-1.5">
            WhatsApp Number <span className="text-primary-dark">*</span>
          </label>
          <input
            id="cc-whatsapp"
            type="tel"
            value={form.whatsappNumber}
            onChange={(e) => updateField("whatsappNumber", e.target.value)}
            placeholder="e.g. +91 98765 43210"
            className={inputClass(Boolean(errors.whatsappNumber))}
          />
          {errors.whatsappNumber && <p className="text-xs text-red-600 mt-1">{errors.whatsappNumber}</p>}
        </div>

        <div>
          <label htmlFor="cc-email" className="block text-sm font-semibold text-foreground mb-1.5">
            Email Address
          </label>
          <input
            id="cc-email"
            type="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="e.g. name@example.com"
            className={inputClass(Boolean(errors.email))}
          />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="cc-occasion" className="block text-sm font-semibold text-foreground mb-1.5">
            Occasion
          </label>
          <select
            id="cc-occasion"
            value={form.occasion}
            onChange={(e) => updateField("occasion", e.target.value)}
            className={inputClass()}
          >
            {OCCASION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cc-design" className="block text-sm font-semibold text-foreground mb-1.5">
            Preferred Cake Design
          </label>
          <select
            id="cc-design"
            value={form.design}
            onChange={(e) => updateField("design", e.target.value)}
            className={inputClass()}
          >
            {DESIGN_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cc-flavour" className="block text-sm font-semibold text-foreground mb-1.5">
            Flavour
          </label>
          <select
            id="cc-flavour"
            value={form.flavour}
            onChange={(e) => updateField("flavour", e.target.value)}
            className={inputClass()}
          >
            {FLAVOUR_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cc-size" className="block text-sm font-semibold text-foreground mb-1.5">
            Cake Size or Weight
          </label>
          <select
            id="cc-size"
            value={form.sizeOrWeight}
            onChange={(e) => updateField("sizeOrWeight", e.target.value)}
            className={inputClass()}
          >
            {SIZE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cc-servings" className="block text-sm font-semibold text-foreground mb-1.5">
            Number of Servings
          </label>
          <input
            id="cc-servings"
            type="text"
            value={form.servings}
            onChange={(e) => updateField("servings", e.target.value)}
            placeholder="e.g. 15–20 guests"
            className={inputClass()}
          />
        </div>

        <div>
          <label htmlFor="cc-date" className="block text-sm font-semibold text-foreground mb-1.5">
            Required Delivery Date <span className="text-primary-dark">*</span>
          </label>
          <input
            id="cc-date"
            type="date"
            value={form.deliveryDate}
            onChange={(e) => updateField("deliveryDate", e.target.value)}
            className={inputClass(Boolean(errors.deliveryDate))}
          />
          {errors.deliveryDate && <p className="text-xs text-red-600 mt-1">{errors.deliveryDate}</p>}
        </div>

        <div>
          <label htmlFor="cc-location" className="block text-sm font-semibold text-foreground mb-1.5">
            Delivery Location <span className="text-primary-dark">*</span>
          </label>
          <input
            id="cc-location"
            type="text"
            value={form.deliveryLocation}
            onChange={(e) => updateField("deliveryLocation", e.target.value)}
            placeholder="e.g. RS Puram, Coimbatore"
            className={inputClass(Boolean(errors.deliveryLocation))}
          />
          {errors.deliveryLocation && <p className="text-xs text-red-600 mt-1">{errors.deliveryLocation}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="cc-instructions" className="block text-sm font-semibold text-foreground mb-1.5">
          Custom Message or Instructions
        </label>
        <textarea
          id="cc-instructions"
          rows={3}
          value={form.instructions}
          onChange={(e) => updateField("instructions", e.target.value)}
          placeholder="Share the message to write on the cake, colour theme, topper ideas, eggless/dietary notes..."
          className={`${inputClass()} resize-none`}
        />
      </div>

      {status === "opened" && (
        <div className="flex items-start gap-2.5 p-4 rounded-xl bg-green-50 border border-green-200 text-sm text-green-900">
          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">WhatsApp chat window opened with your enquiry details.</p>
            <p className="text-xs mt-1 text-green-800">
              Please review the pre-filled message and tap Send in WhatsApp to complete your enquiry.
            </p>
          </div>
        </div>
      )}

      {status === "blocked" && (
        <div className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Your browser blocked opening WhatsApp automatically.</p>
            <p className="text-xs mt-1">
              Please click the link below to open WhatsApp with your enquiry details:
            </p>
            <a
              href={generatedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-2 px-4 py-2 rounded-full bg-whatsapp text-white text-xs font-semibold hover:brightness-105"
            >
              <MessageCircle className="w-4 h-4" />
              Open WhatsApp Enquiry
            </a>
          </div>
        </div>
      )}

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-whatsapp text-white font-semibold text-base shadow-md hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
      >
        <MessageCircle className="w-5 h-5" />
        Send Custom Cake Enquiry via WhatsApp
      </button>

      <p className="text-xs text-center text-muted">
        Enquiries are sent directly to {siteConfig.name} on WhatsApp ({siteConfig.phone}).
      </p>
    </form>
  );
}
