"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiCompass, FiPenTool, FiCode, FiSend, FiCheckCircle, FiTarget } from "react-icons/fi";

interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    title: "Discovery & Strategy",
    description:
      "We dive deep into your business goals, target audience, and technical requirements. Through workshops and analysis, we outline a clear roadmap for success.",
    icon: <FiCompass size={32} />,
  },
  {
    id: 2,
    title: "Design & Planning",
    description:
      "Our design team creates wireframes and prototypes, ensuring intuitive UX and beautiful aesthetics. We validate designs with stakeholders before development.",
    icon: <FiPenTool size={32} />,
  },
  {
    id: 3,
    title: "Development & Testing",
    description:
      "We build using modern technologies with rigorous testing at every stage. Agile sprints keep you informed with working demos and regular feedback cycles.",
    icon: <FiCode size={32} />,
  },
  {
    id: 4,
    title: "Optimization & Launch",
    description:
      "Performance optimization, security audits, and final quality checks ensure your product is production-ready. We handle deployment and go-live support.",
    icon: <FiSend size={32} />,
  },
  {
    id: 5,
    title: "Support & Growth",
    description:
      "Post-launch, we monitor performance, fix bugs, and implement improvements. We're your partner for scaling and evolving your digital presence.",
    icon: <FiCheckCircle size={32} />,
  },
  {
    id: 6,
    title: "Continuous Improvement",
    description:
      "We analyze metrics, gather user feedback, and implement enhancements. Your success is our success, and we're committed to long-term growth.",
    icon: <FiTarget size={32} />,
  },
];

function ProcessCard({ step, index }: { step: ProcessStep; index: number }) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="flex items-start gap-6"
    >
      {/* Timeline dot and line */}
      <div className="flex flex-col items-center">
        <motion.div
          className="w-12 h-12 rounded-full border-2 border-brand-violet bg-[#0f0f23] flex items-center justify-center text-brand-violet font-bold text-sm"
          whileInView={{ scale: 1.2 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
        >
          {step.id}
        </motion.div>
        {index < PROCESS_STEPS.length - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
            viewport={{ once: true }}
            className="w-0.5 h-24 bg-gradient-to-b from-brand-violet to-transparent mt-2"
          />
        )}
      </div>

      {/* Content */}
      <motion.div
        className="glass-card border border-brand-border rounded-lg p-6 flex-1 group cursor-default"
        whileHover={{ borderColor: "rgba(124, 58, 237, 0.5)" }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-start gap-4 mb-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform">
            {step.icon}
          </div>
          <h3 className="text-xl font-bold text-white">{step.title}</h3>
        </div>
        <p className="text-brand-muted text-sm leading-relaxed">{step.description}</p>
      </motion.div>
    </motion.div>
  );
}

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="process"
      className="relative py-16 md:py-24 overflow-hidden"
    >
      <div className="section-container">
        <div ref={ref} className="section-title mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-mono tracking-widest text-brand-violet border border-brand-violet/30 bg-brand-violet/10 mb-6"
          >
            OUR PROCESS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            How We <span className="gradient-text">Work</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            A proven methodology for delivering exceptional results, from concept to launch and beyond.
          </motion.p>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="space-y-8 max-w-4xl mx-auto"
        >
          {PROCESS_STEPS.map((step, index) => (
            <ProcessCard key={step.id} step={step} index={index} />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <p className="text-brand-muted mb-6 max-w-2xl mx-auto">
            Ready to start your project? Let's discuss how we can help transform your vision into reality.
          </p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 btn-glow px-8 py-4 rounded-lg text-base font-semibold text-white"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Project
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
