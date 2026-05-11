import { propertyListings } from '../data/listings'
import { PropertyCard } from './ui/PropertyCard'
import { SectionHeader } from './ui/SectionHeader'

export function PropertySection() {
  return (
    <section className="bg-[#fbf7ef] py-12 text-gray-900 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Featured Properties"
          description="Explore our handpicked luxury homes"
          actionLabel="View All →"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3">
          {propertyListings.map((item, index) => (
            <PropertyCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
