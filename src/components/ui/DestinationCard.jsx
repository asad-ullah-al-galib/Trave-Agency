import { motion } from 'framer-motion'
import { MapPin, Star } from 'lucide-react'

export function DestinationCard({ item, index }) {
  return (
    <motion.article
      className="premium-box group rounded-[30px] transition hover:shadow-[0_28px_65px_rgba(88,61,18,0.18)]"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
    >
      <div className="relative overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-64"
          loading="lazy"
        />
        <motion.div
          className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-brand-500 px-2 py-1 text-xs text-white sm:right-4 sm:top-4 sm:px-3 sm:text-sm"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
        >
          <Star className="h-3 w-3 fill-current sm:h-4 sm:w-4" />
          4.9
        </motion.div>
      </div>

      <div className="relative z-[1] p-4 sm:p-5">
        <h3 className="mb-2 text-xl font-medium leading-tight text-gray-950 sm:text-[2rem]">{item.title}</h3>
        <div className="mb-3 flex items-center text-xs text-gray-500 sm:text-sm">
          <MapPin className="mr-1 h-3 w-3 sm:h-4 sm:w-4" />
          {item.location}
        </div>
        <div className="text-base font-medium text-brand-600 sm:text-lg">{item.price}</div>
      </div>
    </motion.article>
  )
}
