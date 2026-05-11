import { motion } from 'framer-motion'

export function SectionHeader({ title, description, actionLabel }) {
  return (
    <motion.div
      className="mb-6 flex flex-col items-start justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div>
        <div className="mb-3 section-divider w-24" />
        <h2 className="mb-1 text-3xl font-medium tracking-tight text-gray-950 sm:mb-2 sm:text-5xl">
          {title}
        </h2>
        <p className="max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">{description}</p>
      </div>

      <motion.button
        type="button"
        className="rounded-full border border-brand-400/20 bg-white/70 px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 transition hover:bg-brand-50 sm:text-base"
        whileHover={{ x: 5 }}
        transition={{ duration: 0.3 }}
      >
        {actionLabel}
      </motion.button>
    </motion.div>
  )
}
