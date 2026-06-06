import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ClipboardCheck, MessageSquare, Calendar, Newspaper, ArrowRight } from 'lucide-react'

const actions = [
  {
    to: '/check-in',
    icon: ClipboardCheck,
    label: 'Daily Check-In',
    desc: 'Track your mood & energy',
    color: 'bg-emerald-50 text-brand',
  },
  {
    to: '/community',
    icon: MessageSquare,
    label: 'Community Forum',
    desc: 'Connect & share stories',
    color: 'bg-blue-50 text-blue-700',
  },
  {
    to: '/events',
    icon: Calendar,
    label: 'Events',
    desc: 'Expert talks & workshops',
    color: 'bg-violet-50 text-violet-700',
  },
  {
    to: '/news',
    icon: Newspaper,
    label: 'News & Blogs',
    desc: 'Platform spotlights',
    color: 'bg-amber-50 text-amber-700',
  },
]

export function QuickActions() {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center"
        >
          <h2 className="text-2xl font-bold text-text-primary">Start your wellness journey</h2>
          <p className="mt-2 text-sm text-text-secondary">Everything you need, one tap away</p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {actions.map((action, i) => (
            <motion.div
              key={action.to}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={action.to}
                className="group flex items-center gap-4 rounded-2xl bg-white p-5 card-shadow transition-all hover:-translate-y-1 hover:card-shadow"
              >
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${action.color}`}>
                  <action.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-text-primary">{action.label}</p>
                  <p className="text-xs text-text-muted">{action.desc}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
