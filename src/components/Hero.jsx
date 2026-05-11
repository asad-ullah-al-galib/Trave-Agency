import { motion } from 'framer-motion'
import { MapPin, Search } from 'lucide-react'
import { stats } from '../data/listings'

export function Hero() {
  return (
    <section className="luxury-shell relative overflow-hidden py-10 text-gray-900 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute left-[8%] top-10 h-32 w-32 rounded-full bg-brand-400/18 blur-3xl sm:h-44 sm:w-44"
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-[10%] top-24 h-40 w-40 rounded-full bg-white/8 blur-3xl sm:h-56 sm:w-56"
          animate={{ y: [0, 26, 0], x: [0, -18, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="mb-6 inline-flex max-w-full items-center gap-3 rounded-full border border-brand-300/30 bg-white/65 px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-brand-500 backdrop-blur-xl sm:text-xs sm:tracking-[0.28em]"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="h-2 w-2 rounded-full bg-brand-300 shadow-[0_0_18px_rgba(251,191,36,0.9)]" />
              Luxury Travel & Manpower Concierge
            </motion.div>

            <motion.h1
              className="mb-4 text-balance text-[2.8rem] font-medium leading-[0.92] text-gray-900 sm:mb-6 sm:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Sell the
              <span className="gold-text"> extraordinary </span>
              before the client asks for it
            </motion.h1>

            <motion.p
              className="mb-6 max-w-xl text-base leading-8 text-gray-600 sm:mb-8 sm:text-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Premium overseas travel, destination packages, and elite manpower placement presented
              with the confidence, polish, and trust signal of a high-ticket global brand.
            </motion.p>

            <motion.div
              className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="premium-box flex flex-1 items-center rounded-full px-5 py-4">
                <Search className="mr-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search country, destination, or sector..."
                  className="flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400 sm:text-base"
                  aria-label="Search location"
                />
              </div>
              <motion.button
                type="button"
                className="w-full whitespace-nowrap rounded-full bg-gradient-to-r from-[#ffbf2f] via-[#f5ad12] to-[#f09a00] px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-black transition hover:brightness-110 sm:w-auto sm:px-8"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Now
              </motion.button>
            </motion.div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="premium-box min-h-[96px] rounded-[22px] px-5 py-4 sm:min-h-[unset] sm:rounded-[26px] sm:p-5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  whileHover={{ y: -6, scale: 1.01 }}
                >
                  <div className="mb-1 text-[2rem] font-medium leading-none text-gray-900 sm:mb-2 sm:text-3xl">
                    {stat.number}
                  </div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-gray-500 sm:text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto mt-10 max-w-md px-2 md:mt-0 md:max-w-none md:px-0"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.div
              className="absolute -left-2 -top-2 h-16 w-16 rounded-full bg-brand-400 opacity-20 sm:-left-8 sm:-top-8 sm:h-32 sm:w-32"
              animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />

            <motion.div
              className="absolute -bottom-3 -right-3 h-14 w-14 rounded-full bg-brand-300 opacity-30 sm:-bottom-6 sm:-right-6 sm:h-24 sm:w-24"
              animate={{ scale: [1, 1.3, 1], y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />

            <motion.div
              className="absolute top-1/2 right-0 h-10 w-10 bg-brand-500 opacity-20 sm:-right-4 sm:h-16 sm:w-16"
              style={{ borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' }}
              animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            />

            <motion.div
              className="relative overflow-hidden border border-brand-300/25 shadow-[0_40px_100px_rgba(0,0,0,0.42)]"
              style={{
                background:
                  'linear-gradient(135deg, rgba(251,191,36,0.9) 0%, rgba(217,119,6,0.9) 42%, rgba(255,244,203,0.9) 100%)',
                padding: '8px',
                borderRadius: '34px 34px 82px 34px',
              }}
              whileHover={{ scale: 1.02, rotate: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div
                className="relative overflow-hidden"
                style={{ borderRadius: '28px 28px 74px 28px' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1770198304099-b3974fbf641a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                  alt="Happy travelers on beach"
                  className="h-[280px] w-full object-cover sm:h-[400px] md:h-[500px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-white/5" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-8">
                  <div
                    className="luxury-panel p-3 sm:p-5"
                    style={{ borderRadius: '22px 22px 36px 22px' }}
                  >
                    <div className="mb-2 text-[11px] uppercase tracking-[0.26em] text-brand-100/70">
                      Signature Route
                    </div>
                    <div className="text-xl font-medium leading-tight text-white sm:text-3xl">
                      VIP Gulf & Europe Placement
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-5 left-5 right-5 flex items-center gap-2 border border-brand-200/20 bg-[#fff9ef] p-3 shadow-[0_24px_50px_rgba(0,0,0,0.25)] sm:-bottom-8 sm:left-8 sm:right-auto sm:gap-3 sm:p-4"
              style={{ borderRadius: '22px 22px 30px 22px' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <div className="rounded-lg bg-brand-100 p-2 sm:rounded-xl sm:p-3">
                <MapPin className="h-4 w-4 text-brand-600 sm:h-6 sm:w-6" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-gray-500 sm:text-sm">Elite Access</div>
                <div className="text-sm font-semibold leading-tight text-gray-900 sm:text-lg">
                  350+ Premium Destinations
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
