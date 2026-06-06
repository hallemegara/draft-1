import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { WellnessShowcase } from './WellnessShowcase'

export function Hero() {
  return (
    <section className="px-6 pb-20 pt-12">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full bg-brand-light px-4 py-2"
        >
          <Heart className="h-3.5 w-3.5 fill-brand text-brand" />
          <span className="text-sm font-medium text-brand">A safe space for Ethiopian wellness</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl lg:text-[3.25rem]"
        >
          You are not alone in this journey
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
        >
          Abay Wellness is a supportive community for mental wellness, nutrition, and healthy living — connect with others, access expert guidance, and take care of your wellbeing.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            to="/community"
            className="rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition-all hover:bg-brand-dark"
          >
            Explore the Forum
          </Link>
          <Link
            to="/check-in"
            className="rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-medium text-text-primary transition-all hover:border-brand hover:bg-brand-light"
          >
            Daily Check-In
          </Link>
          <Link
            to="/ai-assistant"
            className="rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-medium text-text-primary transition-all hover:border-gray-300 hover:bg-gray-50"
          >
            AI Assistant
          </Link>
        </motion.div>

        <WellnessShowcase />
      </div>
    </section>
  )
}
