import { motion } from 'framer-motion'
import { Building2 } from 'lucide-react'
import { footerColumns } from '../data/listings'

export function Footer() {
  return (
    <motion.footer
      className="bg-black py-8 text-gray-300 sm:py-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-6 grid grid-cols-2 gap-6 sm:mb-8 sm:gap-8 md:grid-cols-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <Building2 className="h-5 w-5 text-brand-500 sm:h-6 sm:w-6" />
              <span className="font-semibold tracking-[0.12em] text-white">DreamEstate</span>
            </div>
            <p className="text-xs sm:text-sm">
              Your trusted partner in finding the perfect property and vacation destination.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-3 text-sm font-medium text-white sm:mb-4 sm:text-base">
                {column.title}
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="transition hover:text-brand-500">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="border-t border-gray-800 pt-6 text-center text-xs sm:pt-8 sm:text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p>© 2026 DreamEstates. All rights reserved.</p>
        </motion.div>
      </div>
    </motion.footer>
  )
}
