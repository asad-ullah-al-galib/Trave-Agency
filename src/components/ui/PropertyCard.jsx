import { motion } from 'framer-motion'
import { Heart, MapPin } from 'lucide-react'

export function PropertyCard({ item, index }) {
  return (
    <motion.article
      className="premium-box group rounded-[30px] transition hover:shadow-[0_28px_65px_rgba(88,61,18,0.18)]"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
    >
      <div className="relative overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-48 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-56"
          loading="lazy"
        />
        <motion.button
          type="button"
          aria-label={`Save ${item.title}`}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-900 transition hover:bg-brand-500 hover:text-white sm:right-4 sm:top-4 sm:h-10 sm:w-10"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
        >
          <Heart className="h-4 w-4 sm:h-5 sm:w-5" />
        </motion.button>
      </div>

      <div className="relative z-[1] p-4 sm:p-5">
        <div className="mb-2 text-xl font-medium text-brand-600 sm:text-2xl">{item.price}</div>
        <h3 className="mb-2 text-xl font-medium leading-tight text-gray-950 sm:text-[2rem]">{item.title}</h3>
        <div className="mb-4 flex items-center text-xs text-gray-500 sm:text-sm">
          <MapPin className="mr-1 h-3 w-3 sm:h-4 sm:w-4" />
          {item.location}
        </div>
        <div className="flex flex-wrap items-center gap-2 border-t border-gray-100 pt-3 text-xs text-gray-600 sm:gap-4 sm:pt-4 sm:text-sm">
          <span>{item.beds} beds</span>
          <span>&bull;</span>
          <span>{item.baths} baths</span>
          <span>&bull;</span>
          <span>{item.sqft} sqft</span>
        </div>
      </div>
    </motion.article>
  )
}
