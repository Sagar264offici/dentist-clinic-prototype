import { motion } from "framer-motion";

const GALLERY_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop",
    caption: "Modern Reception Area",
    category: "Clinic Environment",
  },
  {
    url: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
    caption: "Ergonomic Dental Chair",
    category: "Treatment Room",
  },
  {
    url: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=800&auto=format&fit=crop",
    caption: "Advanced Diagnostics Room",
    category: "Technology",
  },
  {
    url: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop",
    caption: "Patient Care & Checkups",
    category: "Patient Comfort",
  },
  {
    url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop",
    caption: "Sterilization Station",
    category: "Hygiene",
  },
  {
    url: "https://images.unsplash.com/photo-1445527815219-ecbfec67492e?q=80&w=800&auto=format&fit=crop",
    caption: "Premium Clinical Instruments",
    category: "Equipment",
  },
];

function Gallery() {
  return (
    <section
      id="gallery"
      className="py-20 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest mb-3 block">
            Inside the Clinic
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif-heading font-bold text-slate-900 dark:text-white mb-4">
            SmileCare Gallery
          </h2>
          <p className="text-slate-600 dark:text-slate-400 font-light text-base sm:text-lg">
            Explore our state-of-the-art dental facility in Rishikesh, built
            around strict clinical hygiene standards and patient relaxation.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {GALLERY_IMAGES.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.25, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="relative aspect-video sm:aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-sm group border border-slate-200 dark:border-slate-800 cursor-pointer"
            >
              {/* Image element */}
              <img
                src={img.url}
                alt={`${img.caption} - SmileCare Dental Clinic`}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              {/* Hover Caption Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left">
                <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider mb-1">
                  {img.category}
                </span>
                <h3 className="text-base font-semibold text-white">
                  {img.caption}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
