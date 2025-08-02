import { useState } from 'react'
import PromptBox from './PromptBox'
import AiResponseBox from './AiResponseBox'

export default function AiInterface() {
  const [loading, setLoading] = useState(false)
  const [answer, setAnswer] = useState<string | null>(null)

  const askAI = (question: string) => {
    setLoading(true)
    setAnswer(null)

    setTimeout(() => {
      setAnswer(`Mock response for: "${question}"`)
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="flex flex-col h-screen text-white font-sans text-lg">
      {/* Scrollable answer area */}
      <div className="flex-1 overflow-y-auto p-4">
        <AiResponseBox response={answer} loading={loading} />
      </div>

      {/* Prompt input stays at bottom */}
      <div className="w-full p-4 bg-[#303030]">
        <PromptBox onSubmit={askAI} />
      </div>
    </div>
  )
}
