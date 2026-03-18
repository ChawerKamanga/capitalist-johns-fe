import React from "react";

const ContactForm = () => {
  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 sticky top-8">
      <h3 className="faq-category-title mb-5">
        Contact Us
      </h3>

      <form className="space-y-4 contact-form-label">
        {/* Name Fields */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="contact-form-label">
              First name<span className="text-slate-400">*</span>
            </label>
            <input
              type="text"
              placeholder="First name"
              className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-900">
              Last name<span className="text-slate-400">*</span>
            </label>
            <input
              type="text"
              placeholder="Last name"
              className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors"
            />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-slate-900">Email</label>
          <input
            type="email"
            placeholder="you@company.com"
            className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors"
          />
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-slate-900">Phone number</label>
          <input
            type="tel"
            placeholder="+265 889 99 55 88"
            className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors"
          />
        </div>

        {/* Message */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-slate-900">
            Message<span className="text-slate-400">*</span>
          </label>
          <textarea
            rows={4}
            placeholder="Leave us a message"
            className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="button"
          className="w-full cursor-pointer bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-lg transition-colors mt-2"
        >
          Send message
        </button>

        {/* Divider */}
        <div className="py-4">
          <div className="border-t border-dashed border-slate-200"></div>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            className="flex cursor-pointer items-center justify-center py-2.5 border border-slate-200 rounded-lg text-slate-600 text-sm hover:bg-slate-50 transition-colors"
          >
            Whatsapp
          </button>
          <button
            type="button"
            className="flex cursor-pointer items-center justify-center py-2.5 border border-slate-200 rounded-lg text-slate-600 text-sm hover:bg-slate-50 transition-colors"
          >
            Calendly
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
