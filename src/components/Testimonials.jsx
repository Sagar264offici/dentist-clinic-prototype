import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const TESTIMONIALS_DATA = [
  {
    author: "Amit Sharma",
    location: "Rishikesh",
    text: "I was extremely nervous about my root canal, but Dr. XYZ made the entire procedure completely pain-free. The clinic is highly sterile, and the team made sure I was comfortable throughout.",
    rating: 5,
  },
  {
    author: "Priya Rawat",
    location: "Dehradun",
    text: "Got composite fillings and teeth whitening done here. The difference is incredible. Dr. XYZ explains everything clearly without pushing unnecessary treatments. Very trustworthy!",
    rating: 5,
  },
  {
    author: "Rajesh Negi",
    location: "Rishikesh",
    text: "SmileCare is by far the cleanest clinic I've visited in Uttarakhand. Their sterilization standards are top-notch, and the booking schedule is strictly adhered to. Highly recommended.",
    rating: 5,
  },
];

function Testimonials() {
  return (
    <section className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest mb-3 block">
            Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-heading font-bold text-slate-900 dark:text-white mb-4">
            Patient Experiences
          </h2>
          <p className="text-slate-600 dark:text-slate-400 font-light text-base sm:text-lg">
            Real stories from members of our community who restored their smiles
            and oral health at our clinic.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between text-left"
            >
              {/* Decorative Quote Icon */}
              <div className="absolute top-6 right-6 text-slate-200 dark:text-slate-800 pointer-events-none">
                <Quote className="w-10 h-10 transform scale-x-[-1]" />
              </div>

              {/* Card Header (Sample Stamp) */}
              <div className="mb-6">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  Sample Review
                </span>

                {/* Stars */}
                <div className="flex items-center space-x-1 mt-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-500 text-amber-500"
                    />
                  ))}
                </div>
              </div>

              {/* Review Text */}
              <p className="text-slate-600 dark:text-slate-300 text-sm font-light leading-relaxed mb-6 italic">
                "{item.text}"
              </p>

              {/* Reviewer Details */}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-4 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {item.author}
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {item.location}, Uttarakhand
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
