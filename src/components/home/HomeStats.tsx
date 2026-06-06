import { motion } from 'framer-motion'

const stats = [
  { value: '12.5K+', label: 'Community Members' },
  { value: '48K+', label: 'Wellness Sessions' },
  { value: '3.2K+', label: 'Nutrition Plans' },
  { value: '94%', label: 'Wellness Improvement' },
]

export function HomeStats() {
  return (
    <section className="border-y border-black/[0.04] bg-brand-light/40 px-6 py-12">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="text-center"
          >
            <p className="text-3xl font-bold text-brand">{stat.value}</p>
            <p className="mt-1 text-sm text-text-secondary">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
