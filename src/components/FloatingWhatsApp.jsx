import { motion } from 'framer-motion'

function FloatingWhatsApp() {
  const whatsappNumber = "919876543210" // India code + number
  const message = encodeURIComponent("Hi SmileCare Dental Clinic, I'd like to book an appointment or ask a question about your dental treatments.")
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative flex items-center justify-center w-14 h-14 bg-[#25d366] text-white rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 focus:outline-none"
        aria-label="Contact SmileCare Clinic on WhatsApp"
      >
        {/* Pulsating green ring decoration to draw conversion focus */}
        <span className="absolute inset-0 rounded-full bg-[#25d366]/40 animate-ping pointer-events-none" />
        
        {/* Official WhatsApp Logo SVG */}
        <svg 
          viewBox="0 0 24 24" 
          className="w-7 h-7 fill-white" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.394 9.805-9.805.001-2.621-1.013-5.085-2.86-6.933-1.847-1.847-4.308-2.864-6.93-2.865-5.412 0-9.813 4.401-9.815 9.813-.002 1.638.486 3.246 1.412 4.616l-.926 3.38 3.473-.913.241.143zM17.96 14.54c-.326-.163-1.93-.953-2.229-1.062-.3-.11-.518-.163-.735.163-.217.326-.843 1.062-1.033 1.28-.19.217-.38.244-.706.081-.326-.162-1.378-.508-2.625-1.62-1-.893-1.675-1.996-1.871-2.322-.196-.326-.02-.503.143-.665.146-.146.326-.38.489-.571.163-.19.217-.326.326-.543.11-.217.054-.407-.027-.57-.081-.163-.735-1.769-1.006-2.423-.265-.636-.534-.55-.735-.56l-.625-.01c-.217 0-.57.081-.87.407-.3.326-1.14 1.114-1.14 2.716 0 1.603 1.168 3.151 1.328 3.367.163.217 2.3 3.51 5.572 4.922.778.336 1.386.537 1.86.688.782.248 1.494.213 2.057.129.628-.094 1.93-.788 2.202-1.55.271-.762.271-1.414.19-1.551-.08-.135-.298-.217-.625-.38z" />
        </svg>
      </motion.a>
    </div>
  )
}

export default FloatingWhatsApp
