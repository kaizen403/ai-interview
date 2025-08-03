"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Calendar, Bot, Send, ArrowRight, ArrowDown } from "lucide-react"

const steps = [
  {
    icon: Calendar,
    title: "Invite Saleslift",
    description: "Add it to any calendar event.",
    step: "1",
  },
  {
    icon: Bot,
    title: "Saleslift Runs the Call",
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
    <section id="how-it-works" className="ocean-bg pt-4 md:pt-6 pb-12 md:pb-16 relative overflow-hidden" ref={ref}>
      {/* Different shade overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#00172B]/10 via-[#002B4C]/30 to-[#003E73]/60"></div>
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-light text-white tracking-tight mb-4">
            How Saleslift Works
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Three simple steps to transform your sales meetings
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              whileHover={{ y: -4 }}
              className="relative flex flex-col items-center text-center max-w-xs w-full"
            >
              {/* Icon */}
              <div className="relative mb-6">
                <div className="w-16 h-16 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-white/15 backdrop-blur-lg text-white rounded-full flex items-center justify-center text-sm font-light border border-white/25">
                  {step.step}
                </div>
              </div>

              <h3 className="text-xl font-light text-white tracking-tight mb-2">
                {step.title}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {step.description}
              </p>

              {/* Arrow Connector */}
              {index < steps.length - 1 && (
                <>
                  {/* Desktop horizontal arrow */}
                  <ArrowRight className="hidden lg:block absolute top-1/2 -right-8 transform -translate-y-1/2 h-6 w-6 text-white/60" />
                  {/* Mobile vertical arrow */}
                  <ArrowDown className="lg:hidden mt-6 mb-2 h-6 w-6 text-white/60" />
                </>
              )}

              {/* Connector */}
              {index < steps.length - 1 && (
                <motion.div
                  className="hidden"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.15 }}
                  style={{ originX: 0 }}
                >
                  <motion.div
                    className="absolute top-0 right-0 w-2 h-2 bg-white/50 rounded-full"
                    animate={{ x: [0, 8, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                      delay: 0.8 + index * 0.15,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}