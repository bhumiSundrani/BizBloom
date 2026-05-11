"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiHelpCircle } from "react-icons/fi";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 1,
    question: "What's your typical project timeline?",
    answer:
      "Most projects take 8-16 weeks depending on scope and complexity. We follow an agile methodology with weekly sprints and regular communication. Smaller projects can be completed in 4-6 weeks, while large enterprise solutions may take 6+ months.",
  },
  {
    id: 2,
    question: "Do you work with existing codebases?",
    answer:
      "Absolutely! We specialize in modernizing legacy applications, migrating to new frameworks, and optimizing existing systems. We can audit your code, refactor technical debt, and integrate new features seamlessly.",
  },
  {
    id: 3,
    question: "What's your pricing model?",
    answer:
      "We offer flexible engagement models: fixed-price for well-defined projects, hourly rates for consulting and support, and retainer packages for ongoing development. We'll provide a detailed proposal after understanding your requirements.",
  },
  {
    id: 4,
    question: "How do you ensure code quality and security?",
    answer:
      "We follow industry best practices including code reviews, automated testing (unit, integration, e2e), security audits, and regular dependency updates. We implement proper authentication, data encryption, and compliance with GDPR/SOC 2 standards.",
  },
  {
    id: 5,
    question: "Will you help with deployment and maintenance?",
    answer:
      "Yes! We handle everything from setting up CI/CD pipelines to deploying on platforms like Vercel, AWS, or your preferred infrastructure. We also offer ongoing support, monitoring, and maintenance packages to keep your application running smoothly.",
  },
  {
    id: 6,
    question: "Can you integrate third-party APIs and services?",
    answer:
      "Of course! We have experience integrating with payment gateways (Stripe, PayPal), email services (SendGrid, Nodemailer), AI APIs (OpenAI, Anthropic), analytics, and dozens of other services. We'll handle complex integrations smoothly.",
  },
  {
    id: 7,
    question: "Do you provide post-launch support?",
    answer:
      "Yes, we offer comprehensive support plans including bug fixes, performance optimization, feature additions, and emergency support. Most clients continue with us for ongoing enhancements and scaling.",
  },
  {
    id: 8,
    question: "How do we stay in communication during development?",
    answer:
      "We maintain regular communication through weekly standups, sprint reviews, and Slack/email updates. You'll have visibility into progress, and we're always available for questions or clarifications.",
  },
];

function FAQAccordion({ item }: { item: FAQItem }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="glass-card border border-brand-border rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition-colors"
      >
        <span className="flex items-center gap-3 text-left">
          <span className="hidden sm:flex items-center justify-center w-8 h-8 rounded-lg bg-brand-violet/20 text-brand-violet">
            <FiHelpCircle size={16} />
          </span>
          <h3 className="text-base sm:text-lg font-semibold text-white">
            {item.question}
          </h3>
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <FiChevronDown
            size={20}
            className="text-brand-muted flex-shrink-0"
          />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-brand-border"
          >
            <p className="px-6 py-4 text-brand-muted leading-relaxed">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="faq" className="relative py-16 md:py-24 overflow-hidden">
      <div className="section-container">
        <div ref={ref} className="section-title mb-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-mono tracking-widest text-brand-violet border border-brand-violet/30 bg-brand-violet/10 mb-6"
          >
            FAQ
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Common <span className="gradient-text">Questions</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Everything you need to know about working with BizBloom.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="max-w-3xl mx-auto space-y-4"
        >
          {FAQ_ITEMS.map((item) => (
            <FAQAccordion key={item.id} item={item} />
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-brand-muted mb-6">
            Still have questions? We&apos;re here to help!
          </p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 btn-glow px-8 py-4 rounded-lg text-base font-semibold text-white"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
