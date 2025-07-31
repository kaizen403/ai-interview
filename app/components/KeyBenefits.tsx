"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Users, Brain, Target, Zap, Database, Globe } from "lucide-react"

const benefits = [
  {
    icon: Users,
    title: "Accepts the invite",
    description: "joins as your rep, runs the call end-to-end.",
  },
  {
    icon: Brain,
    title: "Two-way conversation",
    description: "powered by advanced voice + generative AI.",
  },
  {
    icon: Target,
    title: "Reframes 'not interested'",
    description: "with proven sales playbooks.",
  },
  {
    icon: Zap,
    title: "Instantly show slides",
    description: "PDFs, or demo links on request.",
  },
  {
    icon: Database,
    title: "Real-time transcript",
    description: "summary ➜ CRM + email tasks.",
  },
  {
    icon: Globe,
    title: "Spin up unlimited AI reps",
    description: "no hiring, no time-zone gaps.",
  },
]

export default function KeyBenefits() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="key-benefits" className="py-16 md:py-24 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Key Benefits</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover how Rixie transforms your sales process with intelligent automation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: index * 0.2,
              }}
              className="group p-6 rounded-2xl border border-gray-200 bg-white hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="mb-4">
                <benefit.icon className="h-8 w-8 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
