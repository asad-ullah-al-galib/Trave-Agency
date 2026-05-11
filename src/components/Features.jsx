import { motion } from 'framer-motion'
import { BadgeDollarSign, Building2, MapPin, ShieldCheck } from 'lucide-react'
import { featureHighlights } from '../data/listings'

const iconMap = {
  'Premium Listings': Building2,
  'Prime Locations': MapPin,
  'Best Prices': BadgeDollarSign,
  'Expert Service': ShieldCheck,
}

export function Features() {
  return (
    <section className="relative bg-[#f7f0e3] py-12 text-gray-900 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-2 border-y border-brand-300/20 py-2 sm:grid-cols-2 sm:gap-6 sm:py-6 md:grid-cols-4">
          {featureHighlights.map((feature, index) => {
            const Icon = iconMap[feature.title]

            return (
              <motion.div
                key={feature.title}
                className="relative rounded-none border-b border-brand-300/14 bg-transparent px-1 py-5 shadow-none backdrop-blur-0 last:border-b-0 sm:rounded-[24px] sm:border-b-0 sm:bg-white/40 sm:p-5 sm:shadow-[0_10px_28px_rgba(93,68,24,0.05)] sm:backdrop-blur-[2px] md:bg-transparent md:p-4 md:shadow-none"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <div className="mb-5 flex items-center justify-between">
                  <motion.div
                    className="rounded-2xl bg-brand-100 p-3"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon className="h-6 w-6 text-brand-600" />
                  </motion.div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-brand-700/65">
                    Premium
                  </span>
                </div>

                <h3 className="mb-2 text-2xl font-semibold text-gray-950">{feature.title}</h3>
                <p className="text-sm leading-7 text-gray-600">{feature.description}</p>
                {index < featureHighlights.length - 1 ? (
                  <div className="absolute -bottom-2 left-0 h-px w-14 bg-brand-300/30 md:bottom-auto md:left-auto md:right-0 md:top-8 md:h-16 md:w-px" />
                ) : null}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
