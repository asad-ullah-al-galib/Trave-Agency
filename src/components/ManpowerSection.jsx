import { motion } from 'framer-motion'
import { BriefcaseBusiness, Building, HardHat, HeartPulse } from 'lucide-react'
import { countryPricing, manpowerSectors } from '../data/listings'
import { SectionHeader } from './ui/SectionHeader'

const iconMap = {
  'Construction Workforce': HardHat,
  'Hospitality Staffing': BriefcaseBusiness,
  'Healthcare Support': HeartPulse,
  'Industrial Manpower': Building,
}

export function ManpowerSection() {
  return (
    <section className="relative overflow-hidden bg-[#f3ead8] py-12 text-gray-900 sm:py-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-brand-200/30 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-brand-300/20 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Manpower Sector"
          description="Overseas recruitment support across high-demand industries and destinations."
          actionLabel="Apply Now →"
        />

        <div className="mb-10 grid grid-cols-1 gap-4 border-y border-brand-300/20 py-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-4 sm:py-6">
          {manpowerSectors.map((sector, index) => {
            const Icon = iconMap[sector.title]

            return (
              <motion.article
                key={sector.title}
                className="relative rounded-[28px] bg-white/45 p-5 shadow-[0_10px_30px_rgba(93,68,24,0.06)] backdrop-blur-[2px] md:bg-transparent md:shadow-none"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div className="mb-4 inline-flex rounded-2xl bg-brand-100/90 p-3 text-brand-600">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="mb-3 text-[11px] uppercase tracking-[0.2em] text-brand-700/60">
                  Global Deployment
                </div>
                <h3 className="mb-2 text-2xl font-semibold text-gray-950">{sector.title}</h3>
                <p className="text-sm leading-7 text-gray-600">{sector.description}</p>
                {index < manpowerSectors.length - 1 ? (
                  <div className="absolute -bottom-2 left-0 h-px w-16 bg-brand-300/30 md:bottom-auto md:left-auto md:right-0 md:top-8 md:h-20 md:w-px" />
                ) : null}
              </motion.article>
            )
          })}
        </div>

        <div>
          <SectionHeader
            title="Country Packages"
            description="Popular destination countries with starting service pricing."
            actionLabel="See More →"
          />

          <div className="overflow-hidden rounded-[32px] border border-brand-300/20 bg-white/55 shadow-[0_20px_50px_rgba(93,68,24,0.08)] backdrop-blur-md">
            {countryPricing.map((item, index) => (
              <motion.article
                key={item.id}
                className="relative grid grid-cols-1 gap-3 px-5 py-5 transition hover:bg-white/35 sm:grid-cols-[1.2fr_.9fr] sm:items-center sm:px-6"
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="mb-2 text-[11px] uppercase tracking-[0.2em] text-brand-700/55">
                      Destination Market
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-950 sm:text-3xl">{item.country}</h3>
                  </div>
                  <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
                    Available
                  </span>
                </div>
                <div className="sm:text-right">
                  <div className="mb-2 text-3xl font-medium text-brand-600">{item.price}</div>
                  <p className="max-w-md text-sm leading-7 text-gray-600 sm:ml-auto">{item.note}</p>
                </div>
                {index < countryPricing.length - 1 ? (
                  <div className="absolute bottom-0 left-5 right-5 h-px bg-brand-300/18 sm:left-6 sm:right-6" />
                ) : null}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
