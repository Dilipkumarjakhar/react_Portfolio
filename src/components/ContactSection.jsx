import { useState } from 'react';
import { Check, CheckCircle2, Code, Copy, Globe, Mail, Phone, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../data/resumeData';

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleCopy = (key, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  const contactItems = [
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: profile.linkedin,
      href: `https://${profile.linkedin}`,
      icon: Globe,
      external: true,
    },
    {
      key: 'phone',
      label: 'Phone Number',
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, '')}`,
      icon: Phone,
      external: false,
    },
    {
      key: 'email',
      label: 'E-Mail',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      external: false,
    },
    {
      key: 'github',
      label: 'GitHub',
      value: profile.github,
      href: `https://${profile.github}`,
      icon: Code,
      external: true,
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      {/* Left: Contact Info Grid */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45 }}
        className="lg:col-span-6 space-y-8"
      >
        <div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold purple-text-gradient">
            Contact
          </h2>
          <div className="w-10 h-0.5 bg-purple-600 mt-4" />
        </div>

        <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-md">
          Feel free to contact me if you have any questions, project ideas, or opportunities. I am always ready to help!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {contactItems.map((item) => {
            const Icon = item.icon;
            const isCopied = copiedKey === item.key;
            return (
              <div
                key={item.key}
                className="rounded-2xl bg-white/75 border border-white p-3.5 shadow-sm flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-purple-700 flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.label}</span>
                  </p>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer' : undefined}
                    className="block text-sm text-slate-700 hover:text-purple-700 hover:underline mt-1 truncate"
                  >
                    {item.value}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(item.key, item.value)}
                  className="p-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 transition-colors cursor-pointer shrink-0"
                  title={`Copy ${item.label}`}
                  aria-label={`Copy ${item.label}`}
                >
                  {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Right: Interactive Message Card */}
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="lg:col-span-6"
      >
        <div className="rounded-3xl bg-white/85 border border-white p-6 sm:p-8 shadow-xl shadow-purple-900/10">
          {sent ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-purple-600 mx-auto" />
              <h3 className="font-display text-xl font-bold text-slate-900">Message Ready!</h3>
              <p className="text-sm text-slate-600">
                Thanks for reaching out. You can also connect directly via {profile.phone}.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-2 px-5 py-2 rounded-full bg-purple-100 text-purple-700 text-xs font-semibold hover:bg-purple-200 transition-colors cursor-pointer"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-display text-lg font-bold text-slate-900">Send a Quick Note</h3>
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
              <textarea
                rows={3}
                placeholder="Your Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                required
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl purple-card-gradient text-white font-semibold text-sm shadow-lg shadow-purple-500/25 hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
