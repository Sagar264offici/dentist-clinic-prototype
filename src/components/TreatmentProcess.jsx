import { motion } from "framer-motion";
import {
    ClipboardCopy,
    FileText,
    Search,
    ShieldCheck,
    Smile,
} from "lucide-react";

const PROCESS_STEPS = [
  {
    icon: <FileText className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
    stepNumber: "01",
    title: "Consultation",
    desc: "Discuss your symptoms, aesthetic goals, and medical history directly with Dr. XYZ in a private session.",
  },
  {
    icon: <Search className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
    stepNumber: "02",
    title: "Examination",
    desc: "Thorough visual diagnostic scans and optional low-radiation digital X-rays to assess underlying structures.",
  },
  {
    icon: (
      <ClipboardCopy className="w-5 h-5 text-teal-600 dark:text-teal-400" />
    ),
    stepNumber: "03",
    title: "Treatment Planning",
    desc: "Get a transparent, customized layout of recommended procedures, duration, and complete cost breakdown.",
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
    stepNumber: "04",
    title: "Procedure",
    desc: "Experience pain-free treatment in a clean, sterile environment utilizing advanced digital dental gear.",
  },
  {
    icon: <Smile className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
    stepNumber: "05",
    title: "Follow-Up",
    desc: "Receive clear post-op guidelines, recovery tips, and scheduled checkups to ensure lasting clinical results.",
  },
];

function TreatmentProcess() {
  return (
    <section
      id="process"
      className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest mb-3 block">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-heading font-bold text-slate-900 dark:text-white mb-4">
            Your Treatment Journey
          </h2>
          <p className="text-slate-600 dark:text-slate-400 font-light text-base sm:text-lg">
            We structure your dental treatments systematically to ensure
            comfort, transparency, and clinical efficiency at every phase.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative">
          {/* Horizontal line for desktop, hidden on mobile */}
          <div className="hidden lg:block absolute top-[52px] left-8 right-8 h-0.5 bg-slate-200 dark:bg-slate-800 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6 relative z-10">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center lg:items-start text-center lg:text-left bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 lg:bg-transparent lg:border-none p-6 lg:p-0 rounded-2xl shadow-sm lg:shadow-none"
              >
                {/* Step Connector Node */}
                <div className="flex items-center justify-between w-full lg:w-auto mb-4">
                  <div className="w-12 h-12 rounded-full bg-teal-500 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-teal-500/10">
                    {step.stepNumber}
                  </div>
                  {/* Subtle step check indicator */}
                  <div className="p-2 bg-teal-50 dark:bg-slate-800 rounded-lg lg:hidden">
                    {step.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="mt-2 text-left lg:text-left">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 flex items-center justify-start gap-2">
                    <span className="hidden lg:inline">{step.icon}</span>
                    <span>{step.title}</span>
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TreatmentProcess;
