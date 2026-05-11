"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import { FiExternalLink, FiChevronLeft, FiChevronRight } from "react-icons/fi";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

interface Project {
  title: string;
  description: string;
  category: string;
  gradient: string;
  emoji: string;
  link?: string;
  tags: string[];
}

// Demo projects with gradient placeholders (replace with real screenshots via <Image>)
const PROJECTS: Project[] = [
  {
    title: "FlowHire SaaS",
    description:
      "End-to-end recruitment platform with AI-powered candidate scoring, video interviews, and automated pipeline management.",
    category: "SaaS Platform",
    gradient: "from-blue-600 via-indigo-700 to-violet-800",
    emoji: "🚀",
    tags: ["Next.js", "AI", "Stripe", "PostgreSQL"],
  },
  {
    title: "NutriBot AI",
    description:
      "Conversational AI nutritionist that generates personalised meal plans and tracks macros — integrated with wearables APIs.",
    category: "AI Application",
    gradient: "from-violet-700 via-purple-700 to-pink-700",
    emoji: "🤖",
    tags: ["GPT-4", "LangChain", "React", "Node"],
  },
  {
    title: "LuxeStay Booking",
    description:
      "Premium villa rental platform with dynamic pricing, 3D virtual tours, and an integrated payment gateway.",
    category: "Marketplace",
    gradient: "from-amber-600 via-orange-700 to-red-700",
    emoji: "🏡",
    tags: ["Next.js", "Stripe", "Maps API", "TypeScript"],
  },
  {
    title: "PulseAnalytics",
    description:
      "Real-time business intelligence dashboard with custom chart builder, CSV import, and shareable report links.",
    category: "Dashboard",
    gradient: "from-cyan-600 via-teal-700 to-emerald-700",
    emoji: "📊",
    tags: ["React", "D3.js", "WebSockets", "Redis"],
  },
  {
    title: "LegalEase Portal",
    description:
      "AI-powered document review tool for law firms — summarises contracts, flags risky clauses, and exports reports.",
    category: "AI + LegalTech",
    gradient: "from-slate-600 via-indigo-700 to-blue-700",
    emoji: "⚖️",
    tags: ["Claude API", "PDF.js", "Next.js", "Auth"],
  },
  {
    title: "ShopSprint Commerce",
    description:
      "High-performance e-commerce store with personalised recommendations, lightning-fast checkout, and headless CMS.",
    category: "E-Commerce",
    gradient: "from-rose-600 via-pink-700 to-fuchsia-700",
    emoji: "🛍️",
    tags: ["Next.js Commerce", "Sanity", "Stripe", "Vercel"],
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative h-[420px] rounded-2xl overflow-hidden border border-brand-border glass-card">
      {/* Gradient header (placeholder for screenshot) */}
      <div
        className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}
      >
        <span className="text-6xl">{project.emoji}</span>
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
        {/* Category badge */}
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-mono text-white bg-black/30 backdrop-blur-sm border border-white/10">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display font-semibold text-lg text-white mb-2">{project.title}</h3>
        <p className="text-brand-muted text-sm leading-relaxed mb-4 line-clamp-3">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded text-[11px] font-mono text-brand-muted border border-brand-border">
              {tag}
            </span>
          ))}
        </div>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-brand-violet hover:text-white transition-colors"
          >
            View Project <FiExternalLink size={14} />
          </a>
        )}
      </div>
    </div>
  );
}

export default function PortfolioCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="portfolio" className="relative py-16 md:py-24 overflow-hidden">
      <div className="section-container">
        <div ref={ref} className="section-title">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-mono tracking-widest text-brand-violet border border-brand-violet/30 bg-brand-violet/10 mb-6"
          >
            PORTFOLIO
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} 
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Projects We&apos;re <span className="gradient-text">Proud Of</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }} 
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            A selection of products we&apos;ve designed, built, and launched for our clients.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          {/* Custom nav buttons */}
          <button
            className="portfolio-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-10 w-12 h-12 rounded-full glass-card border border-brand-border flex items-center justify-center text-white hover:bg-brand-violet/20 transition-colors hidden md:flex"
            aria-label="Previous"
          >
            <FiChevronLeft size={20} />
          </button>
          <button
            className="portfolio-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-10 w-12 h-12 rounded-full glass-card border border-brand-border flex items-center justify-center text-white hover:bg-brand-violet/20 transition-colors hidden md:flex"
            aria-label="Next"
          >
            <FiChevronRight size={20} />
          </button>

          <Swiper
            modules={[Pagination, Autoplay, Navigation]}
            pagination={{ clickable: true, el: ".portfolio-pagination" }}
            navigation={{ prevEl: ".portfolio-prev", nextEl: ".portfolio-next" }}
            autoplay={{ delay: 5000, disableOnInteraction: true }}
            loop={true}
            spaceBetween={24}
            breakpoints={{
              0:   { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1280:{ slidesPerView: 3 },
            }}
            className="!pb-16"
          >
            {PROJECTS.map((project) => (
              <SwiperSlide key={project.title}>
                <ProjectCard project={project} />
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="portfolio-pagination flex justify-center gap-2 mt-4" />
        </motion.div>
      </div>
    </section>
  );
}