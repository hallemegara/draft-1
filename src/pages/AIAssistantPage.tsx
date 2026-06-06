import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Bot } from 'lucide-react'

type Message = { role: 'ai' | 'user'; text: string }

const initialMessages: Message[] = [
  {
    role: 'ai',
    text: "Hello! I'm your Abay Wellness AI assistant. How are you feeling today? I'm here to support your mental wellness, nutrition, and healthy lifestyle journey.",
  },
]

export function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: input },
      {
        role: 'ai',
        text: "Thank you for sharing. Based on what you've told me, I'd recommend taking a few deep breaths and checking in with our community forum. Would you like me to suggest some wellness resources?",
      },
    ])
    setInput('')
  }

  return (
    <div className="px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light">
            <Bot className="h-6 w-6 text-brand" />
          </div>
          <h1 className="text-2xl font-bold text-text-primary">AI Wellness Assistant</h1>
          <p className="mt-2 text-sm text-text-secondary">
            Your personal guide for mental wellness, nutrition, and healthy living
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex h-[500px] flex-col rounded-3xl bg-white card-shadow"
        >
          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={msg.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
              >
                <div
                  className={
                    msg.role === 'user'
                      ? 'max-w-[80%] rounded-2xl rounded-br-md bg-brand px-4 py-3 text-sm text-white'
                      : 'max-w-[80%] rounded-2xl rounded-bl-md bg-gray-50 px-4 py-3 text-sm text-text-primary'
                  }
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 p-4">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
              <button
                onClick={handleSend}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white transition-all hover:bg-brand-dark"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
