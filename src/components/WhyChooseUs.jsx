import { motion } from "framer-motion";
import { Clock, Cpu, Heart, ShieldCheck, UserCheck, Users } from "lucide-react";

const ADVANTAGES = [
  {
    icon: <Cpu className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
    title: "Modern Technology",
    desc: "Digital X-rays, rotary endodontics, and modern restorative materials for precise, fast diagnostic results.",
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
    title: "Hygienic Environment",
    desc: "Strict adherence to safety guidelines, utilizing class-B autoclave sterilization and disposable instruments.",
  },
  {
    icon: <Heart className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
    title: "Comfortable Treatment",
    desc: "A calm, gentle approach and localized anesthesia techniques aimed at providing a virtually painless experience.",
  },
  {
    icon: <UserCheck className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
    title: "Personalized Care",
    desc: "We listen to your goals and customize treatment timelines, keeping you fully informed at every stage.",
  },
  {
    icon: <Users className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
    title: "Professional Team",
    desc: "Supervised by experienced specialists committed to continuing education and modern medical ethics.",
  },
  {
    icon: <Clock className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
    title: "Flexible Appointments",
    desc: "Morning and evening consultation slots, structured to respect your personal work schedules.",
  },
];

function WhyChooseUs() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest mb-3 block">
            Why SmileCare
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-heading font-bold text-slate-900 dark:text-white mb-4">
            Clinical Excellence You Can Trust
          </h2>
          <p className="text-slate-600 dark:text-slate-400 font-light text-base sm:text-lg">
            We merge professional expertise with warm, personalized attention,
            guaranteeing a comfortable and successful dental experience.
          </p>
        </div>

        {/* Advantage Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {ADVANTAGES.map((adv, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 flex items-start space-x-4 text-left"
            >
              {/* Icon Container */}
              <div className="p-3 bg-teal-50 dark:bg-slate-950 rounded-xl flex-shrink-0">
                {adv.icon}
              </div>

              {/* Content */}
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
                  {adv.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-light leading-relaxed">
                  {adv.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
