import {
    Camera,
    CheckCircle2,
    ExternalLink,
    GitBranch,
    Mail,
    MapPin,
    Stethoscope,
} from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Clinic", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQs", href: "#faq" },
  { label: "Contact Us", href: "#contact" },
];

const CLINIC_SERVICES = [
  "Root Canal Treatment",
  "Teeth Whitening",
  "Dental Fillings",
  "Dental Crowns & Bridges",
  "Smile Makeover",
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 transition-colors duration-300 pt-16 pb-8 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Foot Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              className="flex items-center space-x-2 text-teal-400 group"
            >
              <div className="p-1.5 bg-slate-800 rounded-lg group-hover:scale-105 transition-transform duration-200">
                <Stethoscope className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-serif-heading">
                SmileCare
              </span>
            </a>
            <p className="text-sm font-light leading-relaxed text-slate-400">
              SmileCare Dental Clinic offers premium dental care in Rishikesh.
              Led by Dr. XYZ, we specialize in high-tech treatments in a warm,
              sterile, and patient-first setup.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 hover:bg-teal-600 text-slate-300 hover:text-white rounded-lg transition-colors duration-200"
                aria-label="Follow SmileCare on Facebook"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 hover:bg-teal-600 text-slate-300 hover:text-white rounded-lg transition-colors duration-200"
                aria-label="Follow SmileCare on Instagram"
              >
                <svg
                  className="w-4 h-4 fill-none stroke-current"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 hover:bg-teal-600 text-slate-300 hover:text-white rounded-lg transition-colors duration-200"
                aria-label="Follow SmileCare on Twitter"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-800 hover:bg-teal-600 text-slate-300 hover:text-white rounded-lg transition-colors duration-200"
                aria-label="Follow SmileCare on LinkedIn"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-5">
              Sitemap
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="text-sm font-light hover:text-teal-400 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-5">
              Our Treatments
            </h3>
            <ul className="space-y-3">
              {CLINIC_SERVICES.map((srv, i) => (
                <li key={i}>
                  <a
                    href="#services"
                    className="text-sm font-light hover:text-teal-400 transition-colors duration-200"
                  >
                    {srv}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-5">
              Contact Us
            </h3>
            <p className="text-sm font-light text-slate-400">
              Badrinath Road, Tapovan, Rishikesh, Uttarakhand - 249192
            </p>
            <p className="text-sm font-light">
              <span className="font-semibold text-slate-300">Helpline:</span>{" "}
              <a href="tel:+919876543210" className="hover:text-teal-400">
                +91-98765-43210
              </a>
            </p>
            <p className="text-sm font-light">
              <span className="font-semibold text-slate-300">Email:</span>{" "}
              <a
                href="mailto:info@smilecaredentalrishikesh.com"
                className="hover:text-teal-400 break-all"
              >
                info@smilecaredentalrishikesh.com
              </a>
            </p>
          </div>
        </div>

        {/* Developer Info */}
        <div className="border-t border-slate-800 pt-10 mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-slate-950/80 border border-slate-800 p-8 space-y-6 shadow-xl shadow-slate-950/20">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">
                  Designed & Developed by
                </p>
                <h3 className="mt-3 text-2xl font-serif-heading font-bold text-white">
                  Sagar Pathak
                </h3>
                <p className="mt-2 text-sm text-slate-300 font-medium">
                  Frontend Developer & UI/UX Designer
                </p>
              </div>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-teal-500/15 text-teal-400">
                <CheckCircle2 className="w-7 h-7" />
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              Crafting polished digital experiences for modern businesses with
              React, responsive interfaces, portfolio sites, and custom web
              apps.
            </p>

            <div className="grid grid-cols-1 gap-3 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-400 mt-1" />
                <span>Rishikesh, Uttarakhand, India</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-teal-400 mt-1" />
                <span>nooneisusingthismail@gmail.com</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-950/80 border border-slate-800 p-8 shadow-xl shadow-slate-950/20">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-teal-400 mb-6">
              Connect with me
            </h3>
            <div className="grid gap-4">
              <a
                href="https://www.linkedin.com/in/sagarakanoone/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-200 transition hover:border-teal-400 hover:text-white"
              >
                <ExternalLink className="w-5 h-5 text-teal-400" />
                linkedin.com/in/sagarakanoone
              </a>
              <a
                href="https://github.com/Sagar264offici/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-200 transition hover:border-teal-400 hover:text-white"
              >
                <GitBranch className="w-5 h-5 text-teal-400" />
                github.com/Sagar264offici
              </a>
              <a
                href="https://instagram.com/multiverse.sagar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-200 transition hover:border-teal-400 hover:text-white"
              >
                <Camera className="w-5 h-5 text-teal-400" />
                instagram.com/multiverse.sagar
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 mt-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-light text-slate-500">
            © {currentYear} Sagar Pathak. All Rights Reserved.
          </p>

          <div className="px-3 py-1 bg-slate-800/60 border border-slate-800 rounded-lg max-w-md md:max-w-none">
            <p className="text-[10px] font-medium tracking-wide text-amber-500/80">
              Disclaimer: This is a portfolio prototype website. Content,
              ratings, doctor names, and certifications are illustrative
              placeholder assets.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
