import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-black/[0.04] bg-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand">
            <Heart className="h-3.5 w-3.5 fill-white text-white" />
          </div>
          <span className="text-sm font-semibold text-text-primary">Abay Wellness</span>
        </Link>
        <p className="text-center text-sm text-text-muted">
          A safe, supportive space for Ethiopian wellness — mind, body, and community.
        </p>
      </div>
    </footer>
  )
}
