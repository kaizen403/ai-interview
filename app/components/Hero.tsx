"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient"
import { useState } from "react"
import { X, ArrowRight, Lock, Mail, Rocket } from "lucide-react"

function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
      380 - i * 5 * position
    } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
      152 - i * 5 * position
    } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
      684 - i * 5 * position
    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    color: `rgba(15,23,42,${0.1 + i * 0.03})`,
    width: 0.4 + i * 0.02,
  }))

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg className="w-full h-full text-blue-800" viewBox="0 0 696 316" fill="none">
        <title>Background Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={typeof window !== 'undefined' && window.innerWidth < 768 ? path.width * 1.5 : path.width}
            strokeOpacity={0.05 + path.id * 0.015}
            initial={{ pathLength: 0.3, opacity: 0.6 }}
            animate={{
              pathLength: 1,
              opacity: [0.15, 0.3, 0.15],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  )
}

export default function Hero() {
  const words = "AI that Leads Your Meetings, Not Just Logs Them".split(" ")
  const [tryNowOpen, setTryNowOpen] = useState(false)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    email: '',
    meetLink: '',
    accessCode: ''
  })
  const [errors, setErrors] = useState({
    email: '',
    meetLink: '',
    accessCode: ''
  })

  const openCalendly = () => {
    if (typeof window !== 'undefined' && (window as any).Calendly) {
      (window as any).Calendly.initPopupWidget({
        url: 'https://calendly.com/rishivhavle21/15-mins-demo'
      });
    }
  };

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
  }

  const validateMeetLink = (link: string) => {
    const regex = /^https:\/\/meet\.google\.com\/[a-z]{3}-[a-z]{4}-[a-z]{3}$/
    return regex.test(link)
  }

  const handleNext = () => {
    const newErrors = { email: '', meetLink: '', accessCode: '' }
    
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    
    if (!formData.meetLink) {
      newErrors.meetLink = 'Google Meet link is required'
    } else if (!validateMeetLink(formData.meetLink)) {
      newErrors.meetLink = 'Please enter a valid Google Meet link'
    }
    
    setErrors(newErrors)
    
    if (!newErrors.email && !newErrors.meetLink) {
      setStep(2)
    }
  }

  const handleAccessCodeSubmit = () => {
    if (!formData.accessCode) {
      setErrors({ ...errors, accessCode: 'Access code is required' })
      return
    }
    
    if (formData.accessCode.length !== 6) {
      setErrors({ ...errors, accessCode: 'Access code must be 6 digits' })
      return
    }
    
    // Always show incorrect code error
    setErrors({ ...errors, accessCode: 'Incorrect code. Please try again.' })
  }

  const resetForm = () => {
    setTryNowOpen(false)
    setStep(1)
    setFormData({ email: '', meetLink: '', accessCode: '' })
    setErrors({ email: '', meetLink: '', accessCode: '' })
  }

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
            className="mb-6 inline-block"
          >
            <motion.span
              initial={{ clipPath: "inset(0 50% 0 50% round 999px)" }}
              animate={{ clipPath: "inset(0 0% 0 0% round 999px)" }}
              transition={{ delay: 0.35, duration: 0.7, ease: "easeOut" }}
              className="inline-block bg-white/10 backdrop-blur-sm border border-yellow-400/40 text-white/90 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-xs font-semibold relative overflow-hidden"
            >
              {/* animated wave theme inside pill */}
              <svg viewBox="0 0 420 60" className="pointer-events-none absolute inset-0 opacity-40">
                <defs>
                  <linearGradient id="tagWave1" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="rgba(59,130,246,0.55)" />
                    <stop offset="100%" stopColor="rgba(147,197,253,0.35)" />
                  </linearGradient>
                  <linearGradient id="tagWave2" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="rgba(59,130,246,0.35)" />
                    <stop offset="100%" stopColor="rgba(147,197,253,0.22)" />
                  </linearGradient>
                  <clipPath id="pillClip"><rect x="0" y="0" rx="999" ry="999" width="100%" height="100%"/></clipPath>
                </defs>
                <g clipPath="url(#pillClip)">
                  <motion.path d="M0,32 C30,20 60,44 90,32 C120,20 150,44 180,32 C210,20 240,44 270,32 C300,20 330,44 360,32 C390,20 420,44 450,32 L450,60 L0,60 Z" fill="url(#tagWave1)" initial={{ x: 0 }} animate={{ x: [-40, 0, -40] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
                  <motion.path d="M0,40 C30,28 60,52 90,40 C120,28 150,52 180,40 C210,28 240,52 270,40 C300,28 330,52 360,40 C390,28 420,52 450,40 L450,60 L0,60 Z" fill="url(#tagWave2)" initial={{ x: 0 }} animate={{ x: [0, 40, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
                </g>
              </svg>
              <span className="relative z-10">
                The <span className="text-yellow-400">1st</span> AI that runs sales calls end-to-end
              </span>
            </motion.span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light mb-8 tracking-tight">
            {words.map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block mr-3 last:mr-0">
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    key={`${wordIndex}-${letterIndex}`}
                    initial={{ y: 15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: wordIndex * 0.1 + letterIndex * 0.03,
                      type: "spring",
                      stiffness: 150,
                      damping: 25,
                    }}
                    className="inline-block text-white"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-xl text-gray-900 mb-12 max-w-4xl mx-auto font-light tracking-tight leading-relaxed"
          >
            Saleslift joins your Google Meet, speaks like a top sales rep, shares decks on cue, tackles objections, and
            books next steps, all in real time.
          </motion.p>

          {/* Product Hunt launch pill below subheading */}
          <motion.a
            href="https://www.producthunt.com/products/saleslift?launch=saleslift"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border shadow-sm text-sm font-medium mb-8"
            style={{
              background:
                "linear-gradient(180deg, rgba(218,85,47,0.18), rgba(218,85,47,0.10))",
              borderColor: "rgba(218,85,47,0.35)",
              color: "#FFEDE7",
              boxShadow: "0 0 0 1px rgba(218,85,47,0.25) inset, 0 6px 18px rgba(218,85,47,0.15)",
            }}
          >
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-[#DA552F] text-white text-[10px] font-bold">
              PH
            </span>
            Launching on Product Hunt — support us
            <Rocket className="w-4 h-4 opacity-90" />
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6, ease: "easeOut" }}
            className="flex flex-row gap-3 justify-center items-center"
          >
            <button
              className="bg-[#00172B] border border-white/40 text-white px-4 py-3 text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#00172B]/90 rounded-lg flex-1 max-w-[200px]"
              onClick={openCalendly}
            >
              Book Demo
            </button>
            <button
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 px-4 py-3 text-sm font-semibold rounded-lg hover:bg-white/20 transition-all duration-300 flex-1 max-w-[200px]"
              onClick={() => setTryNowOpen(true)}
            >
              Try Now
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Try Now Popup */}
      <AnimatePresence>
        {tryNowOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={resetForm}
            />
            
            {/* Popup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed inset-0 flex items-center justify-center z-50 p-4"
            >
              <div className="w-full max-w-md bg-[#00172B]/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="relative p-6 border-b border-white/10">
                  <h3 className="text-xl font-light text-white text-center">
                    {step === 1 ? 'Start Your Trial' : 'Enter Access Code'}
                  </h3>
                  <button
                    onClick={resetForm}
                    className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors p-2"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Step 1: Email and Meet Link */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-6 space-y-4"
                  >
                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value })
                          if (errors.email) setErrors({ ...errors, email: '' })
                        }}
                        placeholder="Enter your email address"
                        className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
                      />
                      {errors.email && (
                        <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2">
                        Google Meet Link
                      </label>
                      <input
                        type="url"
                        value={formData.meetLink}
                        onChange={(e) => {
                          setFormData({ ...formData, meetLink: e.target.value })
                          if (errors.meetLink) setErrors({ ...errors, meetLink: '' })
                        }}
                        placeholder="https://meet.google.com/xxx-xxxx-xxx"
                        className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
                      />
                      {errors.meetLink && (
                        <p className="text-red-400 text-xs mt-1">{errors.meetLink}</p>
                      )}
                    </div>

                    <button
                      onClick={handleNext}
                      className="w-full bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold px-4 py-3 rounded-lg hover:bg-white/30 transition-all duration-300 flex items-center justify-center gap-2 mt-6"
                    >
                      Next <ArrowRight size={16} />
                    </button>
                  </motion.div>
                )}

                {/* Step 2: Access Code */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-6 space-y-4"
                  >
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Lock className="w-8 h-8 text-white/80" />
                      </div>
                      <p className="text-sm text-white/70 mb-4 px-2">
                        Access code needed due to high demand and limited availability. 
                        <a
                          href="mailto:rishi@saleslift.in"
                          className="inline-flex items-center gap-1 text-blue-300 hover:text-blue-200 transition-colors ml-1"
                        >
                          <Mail size={14} />
                          dm rishi@saleslift.in for one
                        </a>
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white/80 mb-2 text-center">
                        Access Code
                      </label>
                      <input
                        type="text"
                        value={formData.accessCode}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '').slice(0, 6)
                          setFormData({ ...formData, accessCode: value })
                          if (errors.accessCode) setErrors({ ...errors, accessCode: '' })
                        }}
                        placeholder="000000"
                        className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors text-center text-2xl tracking-widest"
                        maxLength={6}
                      />
                      {errors.accessCode && (
                        <p className="text-red-400 text-xs mt-1 text-center">{errors.accessCode}</p>
                      )}
                    </div>

                    <div className="flex gap-3 mt-6">
                      <button
                        onClick={() => setStep(1)}
                        className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 font-semibold px-4 py-3 rounded-lg hover:bg-white/20 transition-all duration-300"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleAccessCodeSubmit}
                        className="flex-1 bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold px-4 py-3 rounded-lg hover:bg-white/30 transition-all duration-300"
                      >
                        Verify
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}
