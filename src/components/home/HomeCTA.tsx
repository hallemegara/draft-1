import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'

export function HomeCTA() {
  return (
    <section className="px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl rounded-3xl bg-brand px-8 py-12 text-center sm:px-12"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
          <Heart className="h-6 w-6 fill-white text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Ready to start your wellness journey?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/80">
          Join thousands of Ethiopians building healthier minds, bodies, and communities.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/check-in"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand transition-all hover:bg-white/90"
          >
            Start Daily Check-In
          </Link>
          <Link
            to="/community"
            className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
          >
            Join the Forum
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
