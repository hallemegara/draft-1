import { motion } from 'framer-motion'
import { Calendar, Clock, Video, Users } from 'lucide-react'
import { wellnessEvents } from '@/data/events'
import { cn } from '@/lib/utils'

export function EventsPage() {
  return (
    <div className="px-6 py-12">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-bold text-text-primary">Expert Talks & Events</h1>
          <p className="mt-2 text-base text-text-secondary">
            Learn from professionals and connect with other members of the community
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {wellnessEvents.map((event, i) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="flex flex-col rounded-3xl bg-white p-7 card-shadow transition-shadow hover:card-shadow"
            >
              <span className={cn('mb-4 inline-flex w-fit rounded-full px-3 py-1 text-xs font-medium', event.categoryColor)}>
                {event.category}
              </span>

              <h2 className="text-lg font-bold leading-snug text-text-primary">
                {event.title}
              </h2>
              <p className="mt-1 text-sm text-text-secondary">with {event.expert}</p>

              <ul className="mt-5 space-y-2.5">
                <li className="flex items-center gap-2.5 text-sm text-text-secondary">
                  <Calendar className="h-4 w-4 shrink-0 text-brand" />
                  {event.date}, {event.time.split('–')[0].trim()}
                </li>
                <li className="flex items-center gap-2.5 text-sm text-text-secondary">
                  <Clock className="h-4 w-4 shrink-0 text-brand" />
                  {event.time}
                </li>
                <li className="flex items-center gap-2.5 text-sm text-text-secondary">
                  <Video className="h-4 w-4 shrink-0 text-brand" />
                  {event.location}
                </li>
                <li className="flex items-center gap-2.5 text-sm text-text-secondary">
                  <Users className="h-4 w-4 shrink-0 text-brand" />
                  {event.capacity}
                </li>
              </ul>

              <p className="mt-5 flex-1 text-sm leading-relaxed text-text-secondary">
                {event.description}
              </p>

              <button className="mt-6 w-full rounded-xl bg-brand py-3 text-sm font-semibold text-white transition-all hover:bg-brand-dark">
                RSVP to attend
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  )
}
