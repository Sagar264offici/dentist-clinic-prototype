import { motion } from 'framer-motion'
import { Calendar, PhoneCall, ArrowDown } from 'lucide-react'

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  }

  return (
    <section 
      id="home" 
      className="relative h-screen min-h-[600px] flex items-center justify-start overflow-hidden bg-slate-950 text-white"
    >
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2000&auto=format&fit=crop')`,
        }}
      >
        {/* Soft, rich dark gradient overlays to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 pt-16">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl text-left"
        >
          {/* Tagline */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center space-x-2 px-3 py-1 bg-teal-500/10 border border-teal-500/30 text-teal-400 rounded-full text-xs sm:text-sm font-semibold mb-6 tracking-wide uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <span>Modern Dentistry in Rishikesh</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-serif-heading font-bold leading-tight tracking-tight text-white mb-6"
          >
            Healthy Smiles <br className="hidden sm:inline" />
            <span className="text-teal-400 bg-clip-text">Start Here</span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            variants={itemVariants}
            className="text-lg sm:text-xl text-slate-300 font-light max-w-lg mb-10 leading-relaxed"
          >
            Professional dental care with advanced technology and patient-focused treatment. Experience comfortable healthcare by the banks of the Ganges.
          </motion.p>

          {/* Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <a 
              href="#appointment" 
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-teal-600 hover:bg-teal-700 active:scale-98 rounded-xl shadow-lg shadow-teal-900/20 transition-all duration-200"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Appointment</span>
            </a>
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-slate-100 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 rounded-xl hover:shadow-lg transition-all duration-200"
            >
              <PhoneCall className="w-5 h-5" />
              <span>Contact Clinic</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Animated Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 z-10 pointer-events-none">
        <span className="text-xs uppercase tracking-widest font-medium opacity-60">Scroll Down</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="p-1 border-2 border-slate-500 rounded-full"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
