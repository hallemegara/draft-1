import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { organizations, type Organization, type OrganizationCategory } from '@/data/organizations'
import { SearchBar } from '@/components/ui/SearchBar'
import { Modal } from '@/components/ui/Modal'
import { CategoryFilter } from '@/components/discover/CategoryFilter'
import { OrganizationCard } from '@/components/discover/OrganizationCard'
import { OrganizationDetail } from '@/components/discover/OrganizationDetail'
import { FeaturedBanner } from '@/components/discover/FeaturedBanner'

export function DiscoverPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<OrganizationCategory>('all')
  const [selectedOrg, setSelectedOrg] = useState<Organization | null>(null)

  const featured = organizations.find((o) => o.id === 'yenehealth')!

  const filtered = useMemo(() => {
    return organizations.filter((org) => {
      const matchesCategory = category === 'all' || org.category === category
      const matchesSearch =
        search === '' ||
        org.name.toLowerCase().includes(search.toLowerCase()) ||
        org.tagline.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [search, category])

  const relatedOrgs = selectedOrg
    ? organizations.filter((o) => selectedOrg.relatedIds.includes(o.id))
    : []

  return (
    <div className="px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-text-primary">Wellness Discovery</h1>
          <p className="mx-auto mt-2 max-w-xl text-base text-text-secondary">
            Explore Ethiopian health startups, wellness centers, and community initiatives
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mx-auto mb-8 max-w-xl">
          <SearchBar value={search} onChange={setSearch} placeholder="Search organizations..." />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mb-10">
          <CategoryFilter active={category} onChange={setCategory} />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-10">
          <FeaturedBanner org={featured} onClick={() => setSelectedOrg(featured)} />
        </motion.div>

        <h2 className="mb-6 text-lg font-semibold text-text-primary">
          All Organizations <span className="text-sm font-normal text-text-muted">({filtered.length})</span>
        </h2>

        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((org, i) => (
              <OrganizationCard key={org.id} org={org} index={i} onClick={() => setSelectedOrg(org)} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-white py-16 text-center card-shadow">
            <p className="text-text-secondary">No organizations found.</p>
          </div>
        )}
      </div>

      <Modal isOpen={!!selectedOrg} onClose={() => setSelectedOrg(null)} size="full" className="overflow-hidden">
        {selectedOrg && (
          <OrganizationDetail org={selectedOrg} relatedOrgs={relatedOrgs} onSelectRelated={setSelectedOrg} />
        )}
      </Modal>
    </div>
  )
}
