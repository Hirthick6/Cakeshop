import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} — premium handcrafted cakes made with love in ${siteConfig.address}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="Crafting sweet memories since day one"
        image="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=1920&q=80"
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  Welcome to {siteConfig.name}, where every cake tells a story. We are a
                  premium cake studio in {siteConfig.address} dedicated to creating show-stopping
                  centrepieces for life&apos;s most cherished celebrations.
                </p>
                <p>
                  From intimate birthday gatherings to grand wedding receptions, our
                  master bakers combine artisan techniques with the finest ingredients to
                  deliver cakes that taste as extraordinary as they look.
                </p>
                <p>
                  We believe ordering a cake should be personal and effortless. That&apos;s
                  why every enquiry is handled directly via WhatsApp — so you can discuss
                  your vision with our team and receive a truly bespoke experience.
                </p>
              </div>
              <div className="mt-8">
                <WhatsAppButton label="Get in Touch" />
              </div>
            </div>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80"
                alt="Our team crafting cakes"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { stat: "363+", label: "Cake Designs" },
              { stat: "10K+", label: "Happy Customers" },
              { stat: "15+", label: "Flavour Options" },
            ].map((item) => (
              <div key={item.label} className="p-8 rounded-2xl bg-lavender/30">
                <p className="font-serif text-4xl font-bold text-primary">{item.stat}</p>
                <p className="text-muted mt-2">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
