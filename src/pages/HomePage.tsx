import { Hero } from '@/components/home/Hero'
import { QuickActions } from '@/components/home/QuickActions'
import { ExplorePages } from '@/components/home/ExplorePages'
import { HomeStats } from '@/components/home/HomeStats'
import { HomeFeatures } from '@/components/home/HomeFeatures'
import { FeaturedStory } from '@/components/home/FeaturedStory'
import { HomeCTA } from '@/components/home/HomeCTA'

export function HomePage() {
  return (
    <>
      <Hero />
      <QuickActions />
      <ExplorePages />
      <HomeStats />
      <HomeFeatures />
      <FeaturedStory />
      <HomeCTA />
    </>
  )
}
