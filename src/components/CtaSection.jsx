import { motion } from 'framer-motion'

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#090909] py-12 text-white sm:py-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl" />
      </div>
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.h2
          className="mb-3 text-4xl font-medium tracking-tight sm:mb-4 sm:text-5xl md:text-6xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Turn attention into high-ticket trust
        </motion.h2>

        <motion.p
          className="mb-6 text-base leading-8 text-white/65 sm:mb-8 sm:text-lg md:text-xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Present luxury travel and manpower services with a visual identity that feels bespoke,
          cinematic, and worth a premium contract.
        </motion.p>

        <motion.div
          className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.button
            type="button"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-brand-700 transition hover:bg-gray-100 sm:px-8 sm:text-base"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Launch Campaign
          </motion.button>

          <motion.button
            type="button"
            className="rounded-full border border-brand-300/45 bg-gradient-to-r from-brand-500 to-brand-600 px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-black transition hover:brightness-110 sm:px-8 sm:text-base"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Consultation
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
