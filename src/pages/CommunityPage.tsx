import { useState } from 'react'
import { motion } from 'framer-motion'
import { PenLine, Image, BarChart2, Eye, Heart, MessageCircle, Share2, TrendingUp } from 'lucide-react'
import { communityPosts, trendingTopics } from '@/data/community'
import { cn } from '@/lib/utils'

export function CommunityPage() {
  const [activeTab, setActiveTab] = useState('all')

  return (
    <div className="px-6 py-12">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-text-primary">Community Forum</h1>
          <p className="mt-2 text-base text-text-secondary">
            Connect, share, and support each other on your wellness journey
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Feed */}
          <div className="space-y-6 lg:col-span-2">
            {/* Create Post */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl bg-white p-6 card-shadow"
            >
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  You
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Share your wellness journey..."
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm placeholder:text-text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                  />
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex gap-1">
                      {[Image, BarChart2].map((Icon, i) => (
                        <button key={i} className="rounded-lg p-2 text-text-muted hover:bg-brand-light hover:text-brand">
                          <Icon className="h-4 w-4" />
                        </button>
                      ))}
                      <span className="flex items-center gap-1 rounded-lg px-2 text-xs text-text-muted">
                        <Eye className="h-3.5 w-3.5" />
                        Anonymous
                      </span>
                    </div>
                    <button className="flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark">
                      <PenLine className="h-3.5 w-3.5" />
                      Post
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Tabs */}
            <div className="flex gap-2">
              {['all', 'trending', 'recent'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-medium capitalize transition-all',
                    activeTab === tab
                      ? 'bg-brand-light text-brand'
                      : 'text-text-secondary hover:bg-gray-100'
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Posts */}
            {communityPosts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="rounded-3xl bg-white p-6 card-shadow"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white',
                      post.anonymous ? 'bg-gray-400' : 'bg-brand'
                    )}>
                      {post.anonymous ? <Eye className="h-4 w-4" /> : post.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text-primary">
                        {post.anonymous ? 'Anonymous' : post.author}
                      </p>
                      <p className="text-xs text-text-muted">{post.group} · {post.timeAgo}</p>
                    </div>
                  </div>
                  {post.trending && (
                    <span className="flex items-center gap-1 rounded-full bg-brand-light px-2.5 py-1 text-xs font-medium text-brand">
                      <TrendingUp className="h-3 w-3" />
                      Trending
                    </span>
                  )}
                </div>

                <h3 className="text-base font-semibold text-text-primary">{post.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary line-clamp-3">
                  {post.content}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="rounded-lg bg-brand-light px-2.5 py-1 text-xs font-medium text-brand">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-6 border-t border-gray-100 pt-4">
                  <button className="flex items-center gap-2 text-sm text-text-muted hover:text-brand">
                    <Heart className="h-4 w-4" />
                    {post.likes}
                  </button>
                  <button className="flex items-center gap-2 text-sm text-text-muted hover:text-brand">
                    <MessageCircle className="h-4 w-4" />
                    {post.comments}
                  </button>
                  <button className="ml-auto flex items-center gap-2 text-sm text-text-muted hover:text-brand">
                    <Share2 className="h-4 w-4" />
                    Share
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-3xl bg-white p-6 card-shadow"
            >
              <h3 className="mb-4 text-sm font-semibold text-text-primary">Trending Topics</h3>
              <div className="space-y-3">
                {trendingTopics.map((topic, i) => (
                  <button
                    key={topic.id}
                    className="flex w-full items-start gap-3 rounded-xl p-2 text-left hover:bg-brand-light/50"
                  >
                    <span className="text-sm font-bold text-brand">{i + 1}</span>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{topic.title}</p>
                      <p className="text-xs text-text-muted">{topic.category} · {topic.posts} posts</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl bg-white p-6 card-shadow"
            >
              <h3 className="mb-3 text-sm font-semibold text-text-primary">Community Guidelines</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li>· Be kind and respectful</li>
                <li>· No medical advice without credentials</li>
                <li>· Use anonymous mode when needed</li>
                <li>· Report harmful content</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
