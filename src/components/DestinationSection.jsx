import { destinations } from '../data/listings'
import { DestinationCard } from './ui/DestinationCard'
import { SectionHeader } from './ui/SectionHeader'

export function DestinationSection() {
  return (
    <section className="bg-[#f7f0e3] py-12 text-gray-900 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Vacation Destinations"
          description="Unforgettable stays in paradise"
          actionLabel="View All →"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3">
          {destinations.map((item, index) => (
            <DestinationCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
