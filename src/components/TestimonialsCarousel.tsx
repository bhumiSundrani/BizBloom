"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

interface Testimonial {
  id: number;
  name: string;
  company: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Chen",
    company: "TechVenture Labs",
    role: "Founder & CEO",
    content:
      "BizBloom transformed our vision into a scalable SaaS product. Their technical expertise and attention to detail exceeded our expectations. We launched on time and under budget!",
    rating: 5,
    avatar: "SC",
  },
  {
    id: 2,
    name: "Marcus Johnson",
    company: "GrowthMetrics",
    role: "Product Manager",
    content:
      "The team at BizBloom doesn't just code — they think like strategists. They suggested optimizations we hadn't considered, resulting in a 40% performance improvement.",
    rating: 5,
    avatar: "MJ",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    company: "StyleHub E-Commerce",
    role: "Founder",
    content:
      "Working with BizBloom was a game-changer for our e-commerce business. They built a stunning platform with seamless checkout and integrated payment systems. Highly recommend!",
    rating: 5,
    avatar: "ER",
  },
  {
    id: 4,
    name: "David Patel",
    company: "FinanceFlow AI",
    role: "CTO",
    content:
      "Their AI integration expertise was exactly what we needed. They implemented complex LLM features that feel natural and intuitive. Truly impressed with their problem-solving.",
    rating: 5,
    avatar: "DP",
  },
  {
    id: 5,
    name: "Jessica Lee",
    company: "DesignDuo Creative",
    role: "Creative Director",
    content:
      "BizBloom brought our creative vision to life beautifully. The responsiveness and animations are perfect. Our clients have been asking for the website alone!",
    rating: 5,
    avatar: "JL",
  },
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="glass-card p-8 h-full flex flex-col rounded-2xl"
    >
      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <FiStar
            key={i}
            size={16}
            className="fill-yellow-400 text-yellow-400"
          />
        ))}
      </div>

      {/* Content */}
      <p className="text-brand-muted mb-6 flex-grow italic">"{testimonial.content}"</p>

      {/* Author */}
      <div className="border-t border-brand-border pt-4 flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-violet-400 flex items-center justify-center text-white font-bold">
          {testimonial.avatar}
        </div>
        <div>
          <p className="text-white font-semibold text-sm">{testimonial.name}</p>
          <p className="text-brand-muted text-xs">
            {testimonial.role} at {testimonial.company}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="testimonials"
      className="relative py-16 md:py-24 overflow-hidden"
    >
      <div className="section-container">
        <div ref={ref} className="section-title">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-mono tracking-widest text-brand-violet border border-brand-violet/30 bg-brand-violet/10 mb-6"
          >
            TESTIMONIALS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Loved by <span className="gradient-text">Our Clients</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Hear from businesses that have transformed with BizBloom.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          {/* Navigation buttons */}
          <button
            className="testimonials-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-10 w-12 h-12 rounded-full glass-card border border-brand-border flex items-center justify-center text-white hover:bg-brand-violet/20 transition-colors hidden md:flex"
            aria-label="Previous testimonial"
          >
            <FiChevronLeft size={20} />
          </button>
          <button
            className="testimonials-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-10 w-12 h-12 rounded-full glass-card border border-brand-border flex items-center justify-center text-white hover:bg-brand-violet/20 transition-colors hidden md:flex"
            aria-label="Next testimonial"
          >
            <FiChevronRight size={20} />
          </button>

          <Swiper
            modules={[Pagination, Autoplay, Navigation]}
            pagination={{ clickable: true, el: ".testimonials-pagination" }}
            navigation={{
              prevEl: ".testimonials-prev",
              nextEl: ".testimonials-next",
            }}
            autoplay={{ delay: 6000, disableOnInteraction: true }}
            loop={true}
            spaceBetween={24}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1280: { slidesPerView: 3 },
            }}
            className="!pb-16"
          >
            {TESTIMONIALS.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <TestimonialCard testimonial={testimonial} />
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="testimonials-pagination flex justify-center gap-2 mt-4" />
        </motion.div>
      </div>
    </section>
  );
}
