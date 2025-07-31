"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Check, X, ArrowRight, Users, MessageSquare, Shield, Zap, Clock, Target } from "lucide-react"
import Link from "next/link"
import Header from "../components/Header"
import Footer from "../components/Footer"

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
}

const slideInLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.4 }
}

export default function RixiePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-purple-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[80vh] w-full flex items-center justify-center overflow-hidden px-4 py-16 md:py-24 lg:py-32">
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-8">
              AI that Leads Your Meetings—Not Just Logs Them
            </h1>
            
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed font-semibold">
              Rixie joins your Google Meet, speaks like a top sales rep, shares decks on cue,
              tackles objections, and books next steps—all in real time.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <div className="inline-block group relative bg-gradient-to-b from-blue-600/10 to-purple-600/10 p-px rounded-2xl backdrop-blur-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <Button className="rounded-[1.15rem] px-8 py-3 text-lg font-semibold backdrop-blur-md bg-gray-900 hover:bg-gray-800 text-white transition-all duration-300 group-hover:-translate-y-0.5 border border-gray-800/20">
                  <span className="opacity-90 group-hover:opacity-100 transition-opacity">Try Rixie Free</span>
                  <ArrowRight className="ml-2 h-5 w-5 opacity-70 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300" />
                </Button>
              </div>

              <Link href="#how-it-works" className="text-lg font-semibold text-gray-700 hover:text-gray-900 transition-colors underline underline-offset-4">
                See How It Works
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="px-4 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Users,
                title: "Autonomous Host",
                description: "Accepts the invite, joins as your rep, runs the call end-to-end."
              },
              {
                icon: MessageSquare,
                title: "Natural Dialogue",
                description: "Two-way conversation powered by advanced voice + generative AI."
              },
              {
                icon: Target,
                title: "Objection Handling",
                description: "Reframes 'not interested' with proven sales playbooks."
              },
              {
                icon: Zap,
                title: "Live Content Sharing",
                description: "Instantly show slides, PDFs, or demo links on request."
              },
              {
                icon: Shield,
                title: "Auto Notes & Follow-Ups",
                description: "Real-time transcript → summary → CRM + email tasks."
              },
              {
                icon: Clock,
                title: "24/7 Scalability",
                description: "Spin up unlimited AI reps—no hiring, no time-zone gaps."
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group"
              >
                <Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border border-gray-200 bg-white/80 backdrop-blur-sm">
                  <CardHeader className="pb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                      <benefit.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl font-semibold text-gray-900">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How Rixie Works */}
      <section id="how-it-works" className="px-4 py-16 md:py-24 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How Rixie Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Three simple steps to transform your sales process</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Invite Rixie",
                description: "Add it to any calendar event."
              },
              {
                step: "2", 
                title: "Rixie Runs the Call",
                description: "Speaks, shares, and logs everything."
              },
              {
                step: "3",
                title: "Auto-Follow-Up",
                description: "Sends recap + next steps and updates your CRM."
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Cluely vs Rixie</h2>
          </motion.div>

          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900"></th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Rixie</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Cluely</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    {
                      feature: "Joins meeting",
                      rixie: { icon: Check, text: "As speaking rep", color: "text-green-600" },
                      cluely: { icon: MessageSquare, text: "Silent overlay only", color: "text-gray-500" }
                    },
                    {
                      feature: "Talks to prospect", 
                      rixie: { icon: Check, text: "Yes", color: "text-green-600" },
                      cluely: { icon: X, text: "No", color: "text-red-500" }
                    },
                    {
                      feature: "Tailored prompts",
                      rixie: { icon: Check, text: "Context-aware", color: "text-green-600" },
                      cluely: { icon: null, text: "Generic", color: "text-yellow-600" }
                    },
                    {
                      feature: "Model limits",
                      rixie: { icon: null, text: "Unlimited*", color: "text-gray-900" },
                      cluely: { icon: null, text: "5 daily on Free", color: "text-gray-600" }
                    },
                    {
                      feature: "Price / Team plan",
                      rixie: { icon: null, text: "$49 / 5 users", color: "text-gray-900" },
                      cluely: { icon: null, text: "$200 / team", color: "text-gray-600" }
                    }
                  ].map((row, index) => (
                    <motion.tr
                      key={index}
                      variants={slideInLeft}
                      initial="initial"
                      whileInView="animate"
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.feature}</td>
                      <td className="px-6 py-4 text-center">
                        <div className={`flex items-center justify-center gap-2 ${row.rixie.color}`}>
                          {row.rixie.icon && <row.rixie.icon className="h-4 w-4" />}
                          <span className="text-sm">{row.rixie.text}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className={`flex items-center justify-center gap-2 ${row.cluely.color}`}>
                          {row.cluely.icon && <row.cluely.icon className="h-4 w-4" />}
                          <span className="text-sm">{row.cluely.text}</span>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-3 bg-gray-50 text-xs text-gray-500">
              *"Unlimited" within fair-use policy on Pro & Team tiers.
            </div>
          </Card>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-4 py-16 md:py-24 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pricing</h2>
            <p className="text-lg text-gray-600">All paid plans start with a 14-day Pro trial.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Free",
                price: "$0",
                description: "5 meetings / wk, basic AI",
                audience: "Kick-the-tires",
                popular: false
              },
              {
                name: "Pro", 
                price: "$19",
                description: "Unlimited AI, 1 rep",
                audience: "Solo closers",
                popular: true
              },
              {
                name: "Team",
                price: "$49", 
                description: "Shared KB, 5 reps",
                audience: "Start-ups & SMBs",
                popular: false
              },
              {
                name: "Enterprise",
                price: "Custom",
                description: "Unlimited",
                audience: "Large orgs / on-prem",
                popular: false
              }
            ].map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Card className={`h-full transition-all duration-300 hover:shadow-lg hover:shadow-blue-100 ${
                  plan.popular ? 'ring-2 ring-blue-500 relative' : ''
                }`}>
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white">
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-2xl font-bold text-gray-900">{plan.name}</CardTitle>
                    <div className="text-4xl font-bold text-gray-900 mb-2">{plan.price}</div>
                    <CardDescription className="text-gray-600">{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-sm text-gray-500 mb-6">{plan.audience}</p>
                    <Button 
                      variant={plan.popular ? "default" : "outline"}
                      className="w-full group-hover:shadow-md transition-shadow duration-300"
                    >
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "Rixie closed two deals for me last week—while I was on vacation.",
                author: "Jamie L., SaaS Founder"
              },
              {
                quote: "Clients think I'm a genius; it's really Rixie feeding me answers.",
                author: "Priya K., Consultant"
              },
              {
                quote: "Setup took five minutes; now every inbound demo is covered 24/7.",
                author: "Alex M., Sales Manager"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="h-full bg-white/80 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <blockquote className="text-gray-700 mb-4 italic">
                      "{testimonial.quote}"
                    </blockquote>
                    <cite className="text-sm font-semibold text-gray-900">
                      — {testimonial.author}
                    </cite>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16 md:py-24 bg-white/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {[
                {
                  question: "Will attendees see Rixie?",
                  answer: "No. Rixie is invisible—no extra meeting tile, no screen-share artifact."
                },
                {
                  question: "Which platforms are supported?",
                  answer: "Any—Zoom, Google Meet, Teams, Webex, Slack, etc."
                },
                {
                  question: "Is data secure?",
                  answer: "Yes. End-to-end encryption, on-device processing; on-prem available."
                },
                {
                  question: "Does Free ever expire?",
                  answer: "Never. Upgrade only when you need more AI minutes."
                },
                {
                  question: "Can Rixie handle custom scripts?",
                  answer: "Upload FAQs, pricing sheets, or playbooks—Rixie uses them live."
                },
                {
                  question: "What languages are supported?",
                  answer: "Multilingual speech + text; major global languages out of the box."
                }
              ].map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-white rounded-lg px-6">
                  <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="px-4 py-16 md:py-24 bg-gradient-to-r from-blue-600 to-purple-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Let Rixie Run Your Next Call?</h2>
            <p className="text-xl mb-8 opacity-90">Start your 14-day Pro trial—no credit card, no strings.</p>
            <Button 
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3 font-semibold transition-all duration-300 hover:shadow-lg"
            >
              Get Started in 60 Seconds
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}