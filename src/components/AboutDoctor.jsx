import { motion } from "framer-motion";
import { Award, CheckCircle, GraduationCap, Heart } from "lucide-react";

function AboutDoctor() {
  const credentials = [
    {
      icon: (
        <GraduationCap className="w-5 h-5 text-teal-600 dark:text-teal-400" />
      ),
      title: "Qualifications",
      desc: "BDS, MDS (Prosthodontics & Implantology)",
    },
    {
      icon: <Award className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      title: "Experience",
      desc: "12+ Years in Advanced Clinical Dentistry",
    },
    {
      icon: <Heart className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      title: "Philosophy",
      desc: "Patient-first, gentle & painless treatments",
    },
  ];

  const specialties = [
    "Single-Visit Root Canal Treatment",
    "Cosmetic Smile Makeover & Veneers",
    "Dental Implants & Fixed Prosthesis",
    "Preventive Pediatric Care",
  ];

  return (
    <section
      id="about"
      className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Doctor Portrait Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-md border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-800">
              <img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop"
                alt="Dr. XYZ - Lead Dentist at SmileCare Clinic"
                className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500"
                loading="lazy"
              />
            </div>
            {/* Accented overlay decoration */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-teal-500/10 dark:bg-teal-500/5 rounded-2xl -z-10 border border-teal-500/20" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-amber-500/10 dark:bg-amber-500/5 rounded-2xl -z-10 border border-amber-500/20" />
          </motion.div>

          {/* Doctor Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            <span className="text-xs sm:text-sm font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest mb-3">
              Meet the Doctor
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif-heading font-bold text-slate-900 dark:text-white mb-6">
              Dr. XYZ
            </h2>

            <p className="text-slate-600 dark:text-slate-400 font-light text-base sm:text-lg mb-8 leading-relaxed">
              Dr. XYZ is a passionate dental surgeon dedicated to providing
              high-quality, comprehensive, and gentle dental care. Specializing
              in prosthodontics and cosmetic design, Dr. XYZ combines
              cutting-edge clinical practices with a friendly, patient-first
              approach to make your dental visit positive and stress-free.
            </p>

            {/* Quote Block */}
            <blockquote className="border-l-4 border-amber-500 pl-4 py-1.5 italic text-slate-700 dark:text-slate-300 mb-8 bg-amber-500/5 dark:bg-amber-500/2 rounded-r-lg">
              "My mission is to deliver world-class dental care in the heart of
              Rishikesh, ensuring every patient is treated with maximum hygiene,
              empathy, and technical excellence."
            </blockquote>

            {/* Quick credentials cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {credentials.map((cred, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 shadow-sm flex flex-col items-start"
                >
                  <div className="p-2 bg-slate-100 dark:bg-slate-900 rounded-lg mb-3">
                    {cred.icon}
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                    {cred.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {cred.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Specialties Checklist */}
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
                Core Specialties & Focus:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {specialties.map((spec, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                    <span className="text-sm text-slate-600 dark:text-slate-300">
                      {spec}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutDoctor;
