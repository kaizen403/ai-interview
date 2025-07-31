"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Calendar, Bot, Send } from "lucide-react"

const steps = [
  {
    icon: Calendar,
    title: "Invite Rixie",
    description: "Add it to any calendar event.",
    step: "1",
  },
  {
    icon: Bot,
    title: "Rixie Runs the Call",
    description: "Speaks, shares, and logs everything.",
    step: "2",
  },
  {
    icon: Send,
    title: "Auto-Follow-Up",
    description: "Sends recap + next steps and updates your CRM.",
    step: "3",
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How Rixie Works</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Three simple steps to transform your sales meetings</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: index * 0.2,
              }}
              className="flex flex-col items-center text-center max-w-xs"
            >
              <div className="relative mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <step.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {step.step}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-16 h-0.5 bg-gray-300 transform translate-x-8" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
