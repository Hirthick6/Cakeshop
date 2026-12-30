import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WhatsAppButton from "@/components/WhatsAppButton";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about ordering handcrafted cakes from Mariyam Joanna Cake Studio.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="FAQ"
        subtitle="Everything you need to know"
        breadcrumbs={[{ label: "FAQ" }]}
      />
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group bg-white rounded-2xl border border-border overflow-hidden"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer font-semibold hover:bg-cream/50 transition-colors list-none">
                  {faq.question}
                  <span className="text-primary text-xl group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <div className="px-5 pb-5 text-foreground/80 leading-relaxed border-t border-border pt-4">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-muted mb-4">Still have questions?</p>
            <WhatsAppButton label="Ask Us on WhatsApp" />
          </div>
        </div>
      </section>
    </>
  );
}
