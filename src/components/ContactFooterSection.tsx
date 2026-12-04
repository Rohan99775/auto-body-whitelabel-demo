import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Navigation,
  Camera,
  Sliders,
  ShieldCheck,
} from 'lucide-react';
import type { ShopConfig } from '../config/shopConfig';

interface ContactFooterSectionProps {
  config: ShopConfig;
  onOpenEstimate: (serviceId?: string) => void;
  onOpenConfigurator: () => void;
}

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  config,
  onOpenEstimate,
  onOpenConfigurator,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredMethod, setPreferredMethod] = useState<'call' | 'text' | 'email'>('text');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name so our estimator knows who to ask for.');
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setError('Please enter a phone number or email address so we can reach you.');
      return;
    }
    if (!message.trim()) {
      setError('Please include a brief note about your vehicle or question.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setError(null);
  };

  const fullAddress = `${config.contact.addressLine1}, ${config.contact.city}, ${config.contact.state} ${config.contact.zip}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

  return (
    <div id="contact">
      {/* Location, Hours & Working Contact Form Section */}
      <section className="py-20 lg:py-26 bg-[#F7F8FA] blueprint-grid border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-widest text-accent">
              <MapPin className="w-3.5 h-3.5" />
              <span>Visit the Shop or Request a Callback</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 leading-tight">
              Drive-In Estimates Welcome. No Appointment Needed.
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              {config.contact.regionLabel}. Swing by our intake bay for a 15-minute written estimate or send our team a quick message below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left Interactive-Style Shop Location & Hours Card */}
            <div className="lg:col-span-5 rounded-2xl bg-slate-950 text-white border border-slate-800 p-6 sm:p-8 flex flex-col justify-between gap-7 shadow-xl">
              <div className="space-y-6">
                {/* Status Badge & Shop Title */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl font-bold text-white">
                      {config.brand.shopName}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">{config.contact.regionLabel}</p>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Bay Open
                  </span>
                </div>

                {/* Address / Phone / Email */}
                <div className="space-y-3.5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4.5 h-4.5 text-accent-on-dark shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-slate-100">{config.contact.addressLine1}</p>
                      <p className="text-slate-400">
                        {config.contact.city}, {config.contact.state} {config.contact.zip}
                      </p>
                    </div>
                  </div>

                  <a
                    href={config.contact.phoneHref}
                    className="flex items-center gap-3 text-slate-100 hover:text-white group"
                  >
                    <Phone className="w-4.5 h-4.5 text-accent-on-dark shrink-0" />
                    <span className="font-mono-tech font-semibold group-hover:underline">
                      {config.contact.phoneDisplay}
                    </span>
                  </a>

                  <a
                    href={`mailto:${config.contact.email}`}
                    className="flex items-center gap-3 text-slate-300 hover:text-white group break-all"
                  >
                    <Mail className="w-4.5 h-4.5 text-accent-on-dark shrink-0" />
                    <span className="group-hover:underline">{config.contact.email}</span>
                  </a>
                </div>

                {/* Shop Hours Table */}
                <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-slate-400 font-semibold">
                    <Clock className="w-3.5 h-3.5 text-accent-on-dark" />
                    <span>Operating Hours</span>
                  </div>
                  <div className="divide-y divide-slate-800/80">
                    {config.contact.hours.map((row) => (
                      <div key={row.days} className="py-2.5 first:pt-0 last:pb-0">
                        <div className="flex items-center justify-between text-xs sm:text-sm">
                          <span className="font-medium text-slate-200">{row.days}</span>
                          <span className="font-mono-tech text-slate-100">{row.time}</span>
                        </div>
                        {row.note && (
                          <p className="text-[11px] text-slate-400 mt-0.5">{row.note}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-semibold text-white transition"
                >
                  <Navigation className="w-4 h-4 text-accent-on-dark" />
                  <span>Get Directions</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenEstimate()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-accent text-sm font-semibold text-white shadow-sm hover:shadow-md transition cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                  <span>Photo Estimate</span>
                </button>
              </div>
            </div>

            {/* Right Working Contact Form */}
            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-xs flex flex-col justify-center">
              {submitted ? (
                <div className="py-8 text-center max-w-md mx-auto space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-950">
                    Message Received by Our Front Desk
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Thank you, <strong className="text-slate-900">{name}</strong>. A repair advisor at{' '}
                    <strong className="text-slate-900">{config.brand.shopName}</strong> will follow up via{' '}
                    <span className="font-semibold text-slate-900">{preferredMethod}</span> within 1 business hour.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition cursor-pointer"
                    >
                      Send Another Message
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenEstimate()}
                      className="px-4 py-2.5 rounded-xl bg-accent text-sm font-semibold text-white transition cursor-pointer"
                    >
                      Upload Damage Photos Instead
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-950">
                      Send a Quick Message or Callback Request
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Have a claim number, fleet inquiry, or scheduling question? We reply promptly during shop hours.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800 font-medium"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Jordan Miller"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-950 placeholder:text-slate-400 focus:bg-white ring-accent"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
                      >
                        Mobile Phone *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(555) 234-5678"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-950 placeholder:text-slate-400 focus:bg-white ring-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-950 placeholder:text-slate-400 focus:bg-white ring-accent"
                      />
                    </div>

                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5">
                        Preferred Reply
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(['text', 'call', 'email'] as const).map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPreferredMethod(method)}
                            className={`py-2.5 rounded-xl text-xs font-semibold capitalize border transition cursor-pointer ${
                              preferredMethod === method
                                ? 'bg-slate-950 text-white border-slate-950'
                                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
                    >
                      Vehicle &amp; How We Can Help *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Example: 2023 Toyota RAV4 — rear bumper and liftgate hit in parking lot, filing through State Farm. Looking to drop off Monday morning."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-950 placeholder:text-slate-400 focus:bg-white ring-accent resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-500">
                      Need a faster photo quote?{' '}
                      <button
                        type="button"
                        onClick={() => onOpenEstimate()}
                        className="font-semibold text-accent hover:underline cursor-pointer"
                      >
                        Open Photo Estimate Drawer →
                      </button>
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-accent shadow-sm hover:shadow-md active:scale-[0.99] transition cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Footer */}
      <footer className="bg-slate-950 text-slate-400 pt-14 pb-24 md:pb-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800/90">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-accent-static" />
                  <span className="font-display font-bold text-white text-xs">
                    {config.brand.shortMark}
                  </span>
                </div>
                <div>
                  <p className="font-display font-bold text-white text-base">
                    {config.brand.shopName}
                  </p>
                  <p className="text-xs text-slate-400">
                    {config.contact.city}, {config.contact.state} • Est. {config.brand.foundedYear}
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                {config.brand.tagline}. Independent, locally owned collision repair built around OEM safety standards and transparent communication.
              </p>
              <div className="inline-flex items-center gap-2 text-xs text-slate-300 bg-slate-900 border border-slate-800 px-3 py-2 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-accent-on-dark shrink-0" />
                <span>{config.brand.warrantyHeadline}</span>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-slate-300 font-semibold">
                Navigation
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#services" className="hover:text-white transition">
                    Collision &amp; Paint Services
                  </a>
                </li>
                <li>
                  <a href="#insurance" className="hover:text-white transition">
                    Insurance Claims &amp; Rights
                  </a>
                </li>
                <li>
                  <a href="#before-after" className="hover:text-white transition">
                    Before &amp; After Proof
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white transition">
                    Verified Reviews &amp; FAQ
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenEstimate()}
                    className="text-accent-on-dark hover:underline font-medium cursor-pointer"
                  >
                    Free Online Photo Estimate
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="font-mono-tech text-xs uppercase tracking-widest text-slate-300 font-semibold">
                Shop Desk &amp; Dispatch
              </h4>
              <p className="text-sm text-slate-300">{fullAddress}</p>
              <p className="font-mono-tech text-sm text-white font-semibold">
                <a href={config.contact.phoneHref} className="hover:underline">
                  {config.contact.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-slate-400">{config.contact.email}</p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenConfigurator}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 rounded-lg px-3 py-1.5 transition cursor-pointer"
                >
                  <Sliders className="w-3.5 h-3.5 text-accent-on-dark" />
                  <span>Customize Demo Shop &amp; Theme</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} {config.brand.shopName}. All rights reserved.
            </p>
            <p>White-Label Automotive Preview Architecture • Ready for Client Deployment</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
