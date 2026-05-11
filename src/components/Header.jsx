import { motion } from 'framer-motion'
import { Building2 } from 'lucide-react'

const navItems = ['Properties', 'Destinations', 'About', 'Contact']

export function Header() {
  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-white/12 bg-[linear-gradient(180deg,rgba(60,57,54,0.92),rgba(132,127,122,0.88))] shadow-[0_14px_40px_rgba(0,0,0,0.16)] backdrop-blur-2xl"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3 sm:h-20">
          <motion.div
            className="min-w-0 flex items-center gap-3"
            whileHover={{ scale: 1.035 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-300/35 bg-gradient-to-br from-brand-300/18 to-brand-500/8 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
              <Building2 className="h-5 w-5 text-brand-200 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <div className="hidden text-[10px] uppercase tracking-[0.34em] text-brand-100/60 sm:block">
                Signature Collection
              </div>
              <span className="block truncate text-lg font-bold tracking-[0.06em] text-white sm:text-2xl sm:tracking-[0.1em]">
                DreamEstate
              </span>
            </div>
          </motion.div>

          <nav
            className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] md:flex"
            aria-label="Primary"
          >
            {navItems.map((item, index) => (
              <motion.a
                key={item}
                href="#"
                className="rounded-full px-5 py-2 text-sm uppercase tracking-[0.22em] text-white/88 transition hover:bg-white/8 hover:text-brand-100"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                {item}
              </motion.a>
            ))}
          </nav>

          <motion.button
            type="button"
            className="shrink-0 rounded-full border border-brand-200/35 bg-gradient-to-r from-[#f4a300] via-[#f0a112] to-[#dc8700] px-4 py-2 text-sm font-semibold text-black shadow-[0_10px_30px_rgba(244,163,0,0.28)] transition hover:-translate-y-0.5 hover:brightness-110 sm:px-7 sm:py-2.5 sm:text-base"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
          >
            Sign In
          </motion.button>
        </div>
      </div>
    </motion.header>
  )
}
