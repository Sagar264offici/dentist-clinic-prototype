import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react'

function Contact() {
  const contactDetails = [
    {
      icon: <MapPin className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      title: "Clinic Location",
      content: "Badrinath Road, Tapovan, Rishikesh, Uttarakhand - 249192",
      link: "https://maps.google.com/?q=Tapovan+Rishikesh+Uttarakhand"
    },
    {
      icon: <Phone className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      title: "Call Helpline",
      content: "+91-98765-43210",
      link: "tel:+919876543210"
    },
    {
      icon: <Mail className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      title: "Email Queries",
      content: "info@smilecaredentalrishikesh.com",
      link: "mailto:info@smilecaredentalrishikesh.com"
    },
    {
      icon: <Clock className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      title: "Working Hours",
      content: "Mon - Sat: 09:30 AM - 07:30 PM (Sunday Closed)",
      link: null
    }
  ]

  return (
    <section id="contact" className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest mb-3 block">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-heading font-bold text-slate-900 dark:text-white mb-4">
            Contact SmileCare
          </h2>
          <p className="text-slate-600 dark:text-slate-400 font-light text-base sm:text-lg">
            Have questions or dental emergencies? Connect with us via email, phone, or visit our clinic directly.
          </p>
        </div>

        {/* Contact Info & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Contact Details List */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4 text-left">
              {contactDetails.map((detail, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-start space-x-4"
                >
                  <div className="p-3 bg-teal-50 dark:bg-slate-800 rounded-xl flex-shrink-0">
                    {detail.icon}
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                      {detail.title}
                    </h3>
                    {detail.link ? (
                      <a 
                        href={detail.link}
                        target={detail.link.startsWith('http') ? "_blank" : undefined}
                        rel={detail.link.startsWith('http') ? "noopener noreferrer" : undefined}
                        className="text-sm text-slate-600 dark:text-slate-300 font-light hover:text-teal-600 dark:hover:text-teal-400 transition-colors duration-200 break-all"
                      >
                        {detail.content}
                      </a>
                    ) : (
                      <p className="text-sm text-slate-600 dark:text-slate-300 font-light">
                        {detail.content}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Quick Consultation Callout */}
            <div className="p-6 rounded-2xl bg-teal-600 dark:bg-teal-800 text-white shadow-sm flex items-center justify-between text-left gap-4">
              <div>
                <h4 className="text-base font-semibold mb-1 text-white">Emergency Toothache?</h4>
                <p className="text-xs text-teal-100">We offer urgent priority slots for walk-ins.</p>
              </div>
              <a 
                href="tel:+919876543210"
                className="px-4 py-2 bg-white text-teal-600 rounded-xl text-xs font-bold shadow hover:bg-slate-50 transition-all duration-200 whitespace-nowrap flex-shrink-0"
              >
                Call Now
              </a>
            </div>
          </div>

          {/* Map Widget */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-grow rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col justify-between p-6 min-h-[350px]">
              
              {/* Mock Map Canvas */}
              <div className="relative flex-grow rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden flex items-center justify-center p-4">
                
                <svg className="absolute inset-0 w-full h-full opacity-60 dark:opacity-30" xmlns="http://www.w3.org/2000/svg">
                  <line x1="10%" y1="0" x2="10%" y2="100%" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1" />
                  <line x1="40%" y1="0" x2="40%" y2="100%" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1.5" />
                  <line x1="75%" y1="0" x2="75%" y2="100%" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1" />
                  <line x1="0" y1="35%" x2="100%" y2="35%" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="2" />
                  <line x1="0" y1="70%" x2="100%" y2="70%" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1" />
                  
                  <path d="M 0,20 Q 200,90 400,30 T 800,10" fill="none" stroke="#22d3ee" strokeWidth="30" strokeOpacity="0.45" />
                  <text x="35%" y="15%" fill="#0891b2" className="text-[10px] font-bold tracking-widest uppercase opacity-70">Ganga River</text>
                  
                  <path d="M 0,110 L 800,160" fill="none" stroke="#e2e8f0" className="dark:stroke-slate-700" strokeWidth="25" />
                  <path d="M 0,110 L 800,160" fill="none" stroke="#94a3b8" className="dark:stroke-slate-600" strokeDasharray="5, 5" strokeWidth="2" />
                  <text x="5%" y="28%" fill="currentColor" className="text-[9px] font-semibold tracking-wider text-slate-500 uppercase">Badrinath Hwy</text>
                </svg>

                {/* Location Pin */}
                <motion.div 
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="z-10 bg-teal-600 dark:bg-teal-500 text-white p-3 rounded-full shadow-lg border-2 border-white flex items-center justify-center cursor-pointer"
                >
                  <MapPin className="w-6 h-6" />
                </motion.div>
                
                {/* Floating location tag */}
                <div className="absolute top-[62%] left-[53%] -translate-x-1/2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-lg shadow-md flex items-center space-x-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                  <span className="text-[10px] font-bold text-slate-900 dark:text-white whitespace-nowrap">SmileCare Clinic</span>
                </div>
              </div>

              {/* Map Actions */}
              <div className="mt-4 flex items-center justify-between">
                <div className="text-left">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">SmileCare Dental Clinic</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Badrinath Road, Tapovan, Rishikesh</p>
                </div>
                <a 
                  href="https://maps.google.com/?q=Tapovan+Rishikesh+Uttarakhand" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center space-x-1 text-xs font-bold text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Contact
