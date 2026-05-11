"use client";

import { motion } from "framer-motion";
import { FiCode, FiDatabase, FiZap, FiCpu, FiShoppingCart, FiTrendingUp } from "react-icons/fi";

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  color: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: "Web Development",
    description: "High-performance, SEO-optimized websites built with modern frameworks and best practices.",
    icon: <FiCode size={32} />,
    features: ["Next.js & React", "Responsive Design", "Performance Optimized", "SEO Ready"],
    color: "from-blue-600 to-cyan-600",
  },
  {
    id: 2,
    title: "Full-Stack Solutions",
    description: "End-to-end application development from frontend UI to backend infrastructure and databases.",
    icon: <FiDatabase size={32} />,
    features: ["Frontend & Backend", "Database Design", "API Development", "Scalable Architecture"],
    color: "from-violet-600 to-purple-600",
  },
  {
    id: 3,
    title: "SaaS Development",
    description: "Complete SaaS platforms with user authentication, billing integration, and multi-tenant support.",
    icon: <FiTrendingUp size={32} />,
    features: ["Auth & Security", "Payment Integration", "Scalability", "Admin Dashboard"],
    color: "from-purple-600 to-pink-600",
  },
  {
    id: 4,
    title: "AI Integration",
    description: "Leverage AI and machine learning to build intelligent features and automate complex workflows.",
    icon: <FiCpu size={32} />,
    features: ["LLM Integration", "ChatGPT API", "Custom ML Models", "Automation"],
    color: "from-orange-600 to-red-600",
  },
  {
    id: 5,
    title: "E-Commerce",
    description: "Feature-rich online stores with product management, checkout, and inventory systems.",
    icon: <FiShoppingCart size={32} />,
    features: ["Product Catalog", "Payment Gateway", "Inventory System", "Analytics"],
    color: "from-green-600 to-emerald-600",
  },
  {
    id: 6,
    title: "Performance & Optimization",
    description: "Optimize existing applications for speed, accessibility, and user experience excellence.",
    icon: <FiZap size={32} />,
    features: ["Speed Optimization", "Accessibility (A11y)", "Core Web Vitals", "User Experience"],
    color: "from-yellow-600 to-orange-600",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Services() {
  return (
    <section id="services" className="relative py-16 md:py-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 -left-1/4 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.15, 0.1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 -right-1/4 w-96 h-96 rounded-full bg-purple-500/20 blur-3xl"
        />
      </div>

      <div className="section-container">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-title"
        >
          <h2>Our Services</h2>
          <p>
            Comprehensive web solutions tailored to transform your business and drive measurable growth.
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid-3-auto"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -4 }}
              transition={{ duration: 0.25 }}
              className="group relative glass-card p-8 transition-all duration-300 h-full flex flex-col overflow-hidden"
            >
              {/* Gradient border on hover */}
              <div
                className={`pointer-events-none absolute inset-0 rounded-xl p-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r ${service.color}`}
              >
                <div className="h-full w-full rounded-[10px] bg-[rgba(15,15,35,0.95)]" />
              </div>

              {/* Icon container */}
              <motion.div
                className={`relative z-10 w-14 h-14 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-4 transition-transform duration-300 group-hover:scale-110`}
              >
                {service.icon}
              </motion.div>

              {/* Title and description */}
              <h3 className="relative z-10 text-xl font-bold mb-3 text-white">{service.title}</h3>
              <p className="relative z-10 text-brand-muted text-sm mb-6 flex-grow">{service.description}</p>

              {/* Features list */}
              <ul className="relative z-10 space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-brand-muted">
                    <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA link */}
              <motion.a
                href="#contact"
                className="relative z-10 inline-flex items-center gap-2 mt-6 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                whileHover={{ x: 4 }}
              >
                Learn more →
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional value proposition */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-brand-muted max-w-2xl mx-auto">
            Every project is customized to your unique business needs. We combine cutting-edge technology
            with proven design patterns to deliver solutions that scale with your ambitions.
          </p>
        </motion.div>
      </div>
    </section>
  );
}