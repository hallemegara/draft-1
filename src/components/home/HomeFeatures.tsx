import { motion } from 'framer-motion'
import { Brain, Salad, Users, Bot } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'Mental Wellness',
    description: 'AI-guided support, mood tracking, and culturally-sensitive mental health resources.',
    color: 'bg-violet-50 text-violet-600',
  },
  {
    icon: Salad,
    title: 'Nutrition Intelligence',
    description: 'Personalized meal plans with Ethiopian superfoods like teff and berbere.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Users,
    title: 'Community Support',
    description: 'Safe spaces for students, women, and anonymous support when you need it.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Bot,
    title: 'AI Personalization',
    description: 'Your wellness journey adapts to your habits, goals, and preferences.',
    color: 'bg-emerald-50 text-brand',
  },
]

export function HomeFeatures() {
  return (
    <section className="bg-white/50 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="text-2xl font-bold text-text-primary">Built for Ethiopian wellness</h2>
          <p className="mt-2 text-sm text-text-secondary">
            A complete ecosystem — mind, body, and community
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl bg-white p-6 card-shadow"
            >
              <div className={`mb-4 inline-flex rounded-xl p-3 ${f.color}`}>
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold text-text-primary">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
