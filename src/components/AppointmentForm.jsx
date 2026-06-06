import { useState } from 'react'
import { CalendarRange, Send, AlertCircle, CheckCircle2 } from 'lucide-react'

const SERVICES = [
  "General Dental Consultation",
  "Root Canal Treatment",
  "Teeth Whitening",
  "Dental Fillings",
  "Dental Crowns & Bridges",
  "Smile Makeover & Veneers",
  "Orthodontic Consultation",
  "Pediatric Dentistry",
  "Tooth Extraction"
]

function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    message: ''
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const getTodayDateString = () => {
    const today = new Date()
    const dd = String(today.getDate()).padStart(2, '0')
    const mm = String(today.getMonth() + 1).padStart(2, '0')
    const yyyy = today.getFullYear()
    return `${yyyy}-${mm}-${dd}`
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = "Full name is required."
    
    const phoneRegex = /^[6-9]\d{9}$/
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required."
    } else if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid 10-digit mobile number."
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required."
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address."
    }

    if (!formData.service) newErrors.service = "Please select a dental service."
    if (!formData.date) newErrors.date = "Please choose a convenient date."

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitSuccess(true)
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        date: '',
        message: ''
      })
    }, 1500)
  }

  const inputClasses = (hasError) =>
    `w-full px-4 py-3 rounded-xl border text-sm transition-colors duration-200 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 ${
      hasError ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
    }`

  return (
    <section id="appointment" className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-md relative overflow-hidden text-left">
          {/* Accent stripe */}
          <div className="absolute top-0 left-0 w-2 h-full bg-teal-500" />
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-xs sm:text-sm font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest mb-2 block">
                Quick Schedule
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif-heading font-bold text-slate-900 dark:text-white">
                Book an Appointment
              </h2>
            </div>
            <div className="flex items-center gap-3 p-3 bg-teal-50 dark:bg-teal-950/50 border border-teal-500/20 rounded-2xl w-fit">
              <CalendarRange className="w-6 h-6 text-teal-600 dark:text-teal-400" />
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Response in 2 Hours</span>
            </div>
          </div>

          {submitSuccess ? (
            <div className="py-10 text-center flex flex-col items-center">
              <div className="p-4 bg-teal-50 dark:bg-teal-950/60 rounded-full text-teal-600 dark:text-teal-400 mb-6">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h3 className="text-xl sm:text-2xl font-serif-heading font-bold text-slate-900 dark:text-white mb-3">
                Appointment Requested Successfully!
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-light max-w-lg mb-8 leading-relaxed">
                Thank you for choosing SmileCare. Our clinic coordinator will review your request and call you shortly to confirm your consultation slot.
              </p>
              <button
                onClick={() => setSubmitSuccess(false)}
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-semibold transition-all cursor-pointer"
              >
                Book Another Slot
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={inputClasses(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <span id="name-error" className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Phone */}
                <div className="flex flex-col">
                  <label htmlFor="phone" className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter 10-digit number"
                    className={inputClasses(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                  {errors.phone && (
                    <span id="phone-error" className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.phone}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="flex flex-col">
                  <label htmlFor="email" className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className={inputClasses(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <span id="email-error" className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.email}
                    </span>
                  )}
                </div>

                {/* Service Dropdown */}
                <div className="flex flex-col">
                  <label htmlFor="service" className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    Select Service <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={inputClasses(errors.service) + ' appearance-none'}
                    style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23475569' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`, backgroundPosition: 'right 12px center', backgroundRepeat: 'no-repeat', backgroundSize: '16px' }}
                    aria-describedby={errors.service ? "service-error" : undefined}
                  >
                    <option value="">Choose a treatment...</option>
                    {SERVICES.map((srv, i) => (
                      <option key={i} value={srv}>{srv}</option>
                    ))}
                  </select>
                  {errors.service && (
                    <span id="service-error" className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.service}
                    </span>
                  )}
                </div>
              </div>

              {/* Date */}
              <div className="flex flex-col max-w-sm">
                <label htmlFor="date" className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Preferred Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  min={getTodayDateString()}
                  value={formData.date}
                  onChange={handleChange}
                  className={inputClasses(errors.date)}
                  aria-describedby={errors.date ? "date-error" : undefined}
                />
                {errors.date && (
                  <span id="date-error" className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.date}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col">
                <label htmlFor="message" className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                  Additional Details or Symptoms <span className="text-slate-400">(Optional)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your dental symptoms or preferred slot timing..."
                  className={inputClasses(false)}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 disabled:cursor-not-allowed text-white font-semibold rounded-xl text-base shadow hover:shadow-md transition-all duration-200 active:scale-95 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send Request</span>
                  </>
                )}
              </button>

            </form>
          )}

        </div>
      </div>
    </section>
  )
}

export default AppointmentForm
