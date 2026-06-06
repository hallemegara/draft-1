import { useState } from 'react'
import { motion } from 'framer-motion'
import { SmilePlus, Zap, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'

const moods = [
  { id: 'rough', label: 'Rough', emoji: '😞' },
  { id: 'low', label: 'Low', emoji: '😔' },
  { id: 'okay', label: 'Okay', emoji: '😐' },
  { id: 'good', label: 'Good', emoji: '🙂' },
  { id: 'great', label: 'Great', emoji: '😊' },
]

export function CheckInPage() {
  const [mood, setMood] = useState('okay')
  const [energy, setEnergy] = useState(50)
  const [sleep, setSleep] = useState(6)
  const [notes, setNotes] = useState('')

  const energyLabel = energy < 33 ? 'Low' : energy < 66 ? 'Okay' : 'Vibrant'
  const selectedMood = moods.find((m) => m.id === mood)!

  return (
    <div className="px-6 py-12">
      <div className="mx-auto max-w-lg">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light">
            <SmilePlus className="h-6 w-6 text-brand" />
          </div>
          <h1 className="text-2xl font-bold text-text-primary">Daily Wellness Check-In</h1>
          <p className="mt-2 text-sm text-text-secondary">
            Take a moment to reflect on how you're feeling today
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl bg-white p-8 card-shadow"
        >
          {/* Mood */}
          <div className="mb-8">
            <div className="mb-4 flex items-center justify-between">
              <label className="text-sm font-semibold text-text-primary">
                How are you feeling today?
              </label>
              <span className="flex items-center gap-1.5 text-sm text-text-secondary">
                <span>{selectedMood.emoji}</span>
                {selectedMood.label}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {moods.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMood(m.id)}
                  className={cn(
                    'flex flex-col items-center gap-1.5 rounded-xl border-2 px-2 py-3 transition-all',
                    mood === m.id
                      ? 'border-brand bg-brand-light'
                      : 'border-transparent bg-gray-50 hover:bg-gray-100'
                  )}
                >
                  <span className="text-2xl">{m.emoji}</span>
                  <span className="text-xs font-medium text-text-secondary">{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Energy */}
          <div className="mb-8">
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-semibold text-text-primary">Energy Level</label>
              <span className="flex items-center gap-1.5 text-sm text-brand">
                <Zap className="h-3.5 w-3.5" />
                {energyLabel}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={energy}
              onChange={(e) => setEnergy(Number(e.target.value))}
              className="wellness-slider"
              style={{
                background: `linear-gradient(to right, var(--color-brand) ${energy}%, var(--color-brand-light) ${energy}%)`,
              }}
              aria-label="Energy level"
            />
            <div className="mt-2 flex justify-between text-xs text-text-muted">
              <span>Exhausted</span>
              <span>Vibrant</span>
            </div>
          </div>

          {/* Sleep */}
          <div className="mb-8">
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-semibold text-text-primary">Hours of Sleep</label>
              <span className="flex items-center gap-1.5 text-sm text-brand">
                <Moon className="h-3.5 w-3.5" />
                {sleep}h
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={12}
              value={sleep}
              onChange={(e) => setSleep(Number(e.target.value))}
              className="wellness-slider"
              style={{
                background: `linear-gradient(to right, var(--color-brand) ${(sleep / 12) * 100}%, var(--color-brand-light) ${(sleep / 12) * 100}%)`,
              }}
              aria-label="Hours of sleep"
            />
            <div className="mt-2 flex justify-between text-xs text-text-muted">
              <span>0h</span>
              <span>12h</span>
            </div>
          </div>

          {/* Notes */}
          <div className="mb-8">
            <label className="mb-3 block text-sm font-semibold text-text-primary">
              Anything on your mind? (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Write a few words about your day..."
              rows={4}
              className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </div>

          {/* Submit */}
          <button className="w-full rounded-xl bg-brand py-3.5 text-sm font-semibold text-white transition-all hover:bg-brand-dark">
            Submit Check-In
          </button>
        </motion.div>
      </div>
    </div>
  )
}
