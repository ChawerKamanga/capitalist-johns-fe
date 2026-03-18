"use client";

import { ContactForm, Layout } from "@/components";
export default function ContactPage() {
  return (
    <Layout showNewsletter={false}>
      <main className="bg-bg-base">
        <section className="bg-[#3EC0E0] py-16">
          <div className="max-w-6xl mx-auto py-16 px-4 md:px-0">
            <div className="mb-8 contact-badge">
              <span className="contact-badge-text">Contact Us</span>
            </div>

            <h1 className="hero-main-heading text-gray-900 mb-8">
              Let&apos;s Build Something <br />
              Great Together
            </h1>

            <p className="service-description text-gray-800 max-w-3xl leading-relaxed">
              Ready to design, fund, and scale your venture? <br />
              We&apos;re here to help.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto -mt-36 font-besley hero-container">
          <div className="max-w-3xl mx-auto py-16">
            <ContactForm />
          </div>
        </section>
      </main>
    </Layout>
  );
}
