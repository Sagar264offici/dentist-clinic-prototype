import { motion } from "framer-motion";
import {
    ArrowRight,
    Baby,
    CalendarCheck,
    Crown,
    Flame,
    Layers,
    Scissors,
    Smile,
    Sparkles,
} from "lucide-react";

const SERVICES_DATA = [
  {
    icon: <Flame className="w-6 h-6 text-teal-600 dark:text-teal-400" />,
    title: "Root Canal Treatment",
    description:
      "Advanced, single-visit therapy using digital rotary tools to save infected teeth and eliminate dental pain comfortably.",
  },
  {
    icon: <Sparkles className="w-6 h-6 text-teal-600 dark:text-teal-400" />,
    title: "Teeth Whitening",
    description:
      "High-grade clinical bleaching systems that lighten teeth up to 8 shades, removing stubborn stains safely and quickly.",
  },
  {
    icon: <Layers className="w-6 h-6 text-teal-600 dark:text-teal-400" />,
    title: "Dental Fillings",
    description:
      "Biocompatible, tooth-colored composite materials that restore cavities invisibly and rebuild functional strength.",
  },
  {
    icon: <Crown className="w-6 h-6 text-teal-600 dark:text-teal-400" />,
    title: "Dental Crowns & Bridges",
    description:
      "Premium ceramic and zirconia crowns to fortify fragile teeth or fill gaps with permanent, natural-looking bridges.",
  },
  {
    icon: <Smile className="w-6 h-6 text-teal-600 dark:text-teal-400" />,
    title: "Smile Makeover",
    description:
      "Custom cosmetic restorations utilizing porcelain veneers and laser gum contouring to transform your facial aesthetics.",
  },
  {
    icon: (
      <CalendarCheck className="w-6 h-6 text-teal-600 dark:text-teal-400" />
    ),
    title: "Orthodontic Consultation",
    description:
      "Diagnostic scans and specialist advice on clear aligners, aesthetic braces, and teeth alignment treatments.",
  },
  {
    icon: <Baby className="w-6 h-6 text-teal-600 dark:text-teal-400" />,
    title: "Pediatric Dentistry",
    description:
      "Friendly, positive oral care sessions designed for children, focusing on dental education, sealants, and cavity prevention.",
  },
  {
    icon: <Scissors className="w-6 h-6 text-teal-600 dark:text-teal-400" />,
    title: "Tooth Extraction",
    description:
      "Safe, sterile, and painless removal of impacted wisdom teeth or non-restorable roots with rapid-healing post-care.",
  },
];

function Services() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 12 },
    },
  };

  return (
    <section
      id="services"
      className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest mb-3 block">
            Expert Care
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-heading font-bold text-slate-900 dark:text-white mb-4">
            Our Dental Services
          </h2>
          <p className="text-slate-600 dark:text-slate-400 font-light text-base sm:text-lg">
            We provide a complete range of dental treatments utilizing modern
            technology, sterile environments, and a painless clinical approach.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8"
        >
          {SERVICES_DATA.map((service, index) => (
            <motion.article
              key={index}
              variants={cardVariants}
              className="group flex flex-col justify-between p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-teal-500/30 dark:hover:border-teal-500/20 transition-all duration-300 hover:-translate-y-1.5"
            >
              <div className="text-left">
                {/* Icon Wrapper */}
                <div className="inline-flex items-center justify-center p-3 bg-teal-50 dark:bg-slate-950 rounded-xl mb-5 group-hover:bg-teal-100 dark:group-hover:bg-slate-800 transition-colors duration-300">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors duration-200">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 font-light">
                  {service.description}
                </p>
              </div>

              {/* CTA link to Booking */}
              <a
                href="#appointment"
                className="inline-flex items-center space-x-2 text-xs font-semibold text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors duration-200"
              >
                <span>Book Consult</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Services;
