import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react'

const FAQ_DATA = [
  {
    question: "How often should I visit the dentist for a checkup?",
    answer: "For most patients, we recommend visiting the clinic every 6 months for a professional cleaning and thorough examination. Regular visits help detect cavities, gum issues, and plaque build-up before they become serious problems."
  },
  {
    question: "Is a root canal treatment painful?",
    answer: "No. With advanced local anesthesia and digital rotary instruments, modern root canal treatments are virtually painless. In fact, the procedure is designed to relieve the intense throbbing pain caused by a dental pulp infection."
  },
  {
    question: "What are your sanitization and safety protocols?",
    answer: "We maintain absolute clinical hygiene. Our clinic utilizes advanced class-B autoclave sterilization systems, medical-grade disinfectants for all surfaces between patients, and single-use disposable diagnostic instruments."
  },
  {
    question: "What cosmetic options do you offer for a smile makeover?",
    answer: "We offer tailored aesthetic solutions, including porcelain veneers, composite bonding, professional laser teeth whitening, and alignment consultations. Dr. XYZ designs a custom virtual map of your smile before treatment starts."
  },
  {
    question: "How should I handle a dental emergency in Rishikesh?",
    answer: "If you experience severe tooth pain, a knocked-out tooth, or dental trauma, call our helpline immediately at +91-98765-43210. We prioritize emergency cases and offer immediate slots for urgent dental relief."
  }
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest mb-3 block">
            Information
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-heading font-bold text-slate-900 dark:text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 dark:text-slate-400 font-light text-sm sm:text-base">
            Get quick details about typical dental procedures, treatments, scheduling, and clinic protocols.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4 text-left">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div 
                key={index} 
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm transition-all duration-300"
              >
                <h3>
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between p-5 text-base sm:text-lg font-semibold text-slate-900 dark:text-white text-left focus:outline-none hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-200 cursor-pointer"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-btn-${index}`}
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                      <span>{item.question}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                    )}
                  </button>
                </h3>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-btn-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-5 pt-0 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-light border-t border-slate-100 dark:border-slate-800 leading-relaxed mt-1">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default FAQ
