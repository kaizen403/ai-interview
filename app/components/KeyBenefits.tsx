"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Calendar, MessageSquare, Shield, Share, FileText, Users } from "lucide-react"

/* --------------------------------------------------------------------------- */
/* Data                                                                        */
/* --------------------------------------------------------------------------- */
const benefits = [
  {
    title: "Accepts the invite",
    description: "Joins as your rep, runs the call end-to-end.",
    icon: Calendar,
  },
  {
    title: "Two-way conversation",
    description: "Powered by advanced voice + generative AI.",
    icon: MessageSquare,
  },
  {
    title: "Reframes \"not interested\"",
    description: "Handles objections with proven playbooks.",
    icon: Shield,
  },
  {
    title: "Instantly show slides",
    description: "PDFs or demo links on request.",
    icon: Share,
  },
  {
    title: "Real-time transcript",
    description: "Summary → CRM + follow-up tasks.",
    icon: FileText,
  },
  {
    title: "Unlimited AI reps",
    description: "No hiring, no time-zone gaps.",
    icon: Users,
  },
] as const

/* --------------------------------------------------------------------------- */
/* Component                                                                    */
/* --------------------------------------------------------------------------- */
export default function KeyBenefits() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section
      id="key-benefits"
      ref={ref}
      className="ocean-bg py-16 md:py-24 relative overflow-hidden"
    >
      {/* Overlay shade */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#00172B]/15 via-[#002B4C]/35 to-[#003E73]/60" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center text-3xl md:text-4xl font-light mb-16"
        >
          Key Benefits
        </motion.h2>

        {/* Desktop: Horizontal infinite loop */}
        <div className="relative overflow-hidden hidden md:block">
          <motion.div
            animate={{
              x: [0, -50 * benefits.length],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-6"
          >
            {/* Duplicate items for seamless loop */}
            {[...benefits, ...benefits].map((b, idx) => (
              <motion.div
                key={`${b.title}-${idx}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: (idx % benefits.length) * 0.1, ease: "easeOut" }}
                className="flex-shrink-0 w-72 p-5 bg-white/8 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl hover:bg-white/12 hover:border-white/30 transition-all duration-300"
              >
                <div className="mb-4">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center">
                    <b.icon className="w-6 h-6 text-white/80" />
                  </div>
                </div>
                <h3 className="text-lg font-medium mb-3 leading-tight text-white/90">
                  {b.title}
                </h3>
                <p className="text-sm opacity-70 leading-relaxed text-white/70">
                  {b.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile: Horizontal infinite loop */}
        <div className="relative overflow-hidden md:hidden">
          <motion.div
            animate={{
              x: [0, -50 * benefits.length],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-4"
          >
            {/* Duplicate items for seamless loop */}
            {[...benefits, ...benefits].map((b, idx) => (
              <motion.div
                key={`mobile-${b.title}-${idx}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: (idx % benefits.length) * 0.1, ease: "easeOut" }}
                className="flex-shrink-0 w-64 p-4 bg-white/8 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg"
              >
                <div className="mb-3">
                  <div className="w-8 h-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center">
                    <b.icon className="w-4 h-4 text-white/80" />
                  </div>
                </div>
                <h3 className="text-sm font-medium mb-2 leading-tight text-white/90">
                  {b.title}
                </h3>
                <p className="text-xs opacity-70 leading-relaxed text-white/70">
                  {b.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
