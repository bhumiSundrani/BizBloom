"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiMail, FiArrowRight, FiCheck } from "react-icons/fi";

export default function ContactForm() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Basic validation
    if (!formState.name || !formState.email || !formState.message) {
      setError("Please fill in all fields");
      setIsLoading(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setSubmitted(true);
      setFormState({ name: "", email: "", message: "" });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-16 md:py-24 overflow-hidden"
    >
      <div className="section-container max-w-4xl">
        <div ref={ref} className="section-title mb-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-mono tracking-widest text-brand-violet border border-brand-violet/30 bg-brand-violet/10 mb-6"
          >
            GET IN TOUCH
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Let&apos;s Build <span className="gradient-text">Together</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Have a project in mind? We&apos;d love to hear about it. Fill out the form below and we&apos;ll get back to you within 24 hours.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-3 gap-8 mb-12"
        >
          {/* Contact Info */}
          <motion.div
            className="glass-card border border-brand-border rounded-lg p-6"
            whileHover={{ borderColor: "rgba(124, 58, 237, 0.5)" }}
          >
            <FiMail className="text-brand-violet mb-3" size={24} />
            <h3 className="font-semibold text-white mb-2">Email</h3>
            <a
              href="mailto:biz.bloom.work@gmail.com"
              className="text-brand-muted hover:text-brand-violet transition-colors"
            >
              biz.bloom.work@gmail.com
            </a>
          </motion.div>

          <motion.div
            className="glass-card border border-brand-border rounded-lg p-6"
            whileHover={{ borderColor: "rgba(124, 58, 237, 0.5)" }}
          >
            <FiMail className="text-brand-violet mb-3" size={24} />
            <h3 className="font-semibold text-white mb-2">Response Time</h3>
            <p className="text-brand-muted">Within 24 hours during business days</p>
          </motion.div>

          <motion.div
            className="glass-card border border-brand-border rounded-lg p-6"
            whileHover={{ borderColor: "rgba(124, 58, 237, 0.5)" }}
          >
            <FiMail className="text-brand-violet mb-3" size={24} />
            <h3 className="font-semibold text-white mb-2">Availability</h3>
            <p className="text-brand-muted">Mon - Fri, 9 AM - 6 PM IST</p>
          </motion.div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="glass-card border border-brand-border rounded-lg p-8 max-w-2xl mx-auto"
        >
          <div className="space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formState.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-lg border border-brand-border bg-white/5 text-white placeholder-brand-muted transition-all focus:outline-none focus:ring-2 focus:ring-brand-blue/50"
                disabled={isLoading}
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-lg border border-brand-border bg-white/5 text-white placeholder-brand-muted transition-all focus:outline-none focus:ring-2 focus:ring-brand-blue/50"
                disabled={isLoading}
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                placeholder="Tell us about your project..."
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-brand-border bg-white/5 text-white placeholder-brand-muted transition-all focus:outline-none focus:ring-2 focus:ring-brand-blue/50 resize-none"
                disabled={isLoading}
              />
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
              >
                {error}
              </motion.div>
            )}

            {/* Success Message */}
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-sm flex items-center gap-2"
              >
                <FiCheck size={16} />
                Message sent successfully! We&apos;ll be in touch soon.
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isLoading || submitted}
              className="w-full btn-glow py-3 rounded-lg text-base font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60"
              whileHover={{ scale: !isLoading && !submitted ? 1.02 : 1 }}
              whileTap={{ scale: !isLoading && !submitted ? 0.98 : 1 }}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : submitted ? (
                <>
                  <FiCheck size={18} />
                  Message Sent
                </>
              ) : (
                <>
                  Send Message
                  <FiArrowRight size={18} />
                </>
              )}
            </motion.button>
          </div>
        </motion.form>

        {/* Additional CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-brand-muted mb-4">
            Prefer a quick conversation? Contact us on WhatsApp!
          </p>
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210"}?text=Hi%20BizBloom,%20I'm%20interested%20in%20your%20services.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white border border-green-500/40 bg-green-500/10 hover:bg-green-500/20 transition-all"
          >
            💬 Chat on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
