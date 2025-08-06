import { useEffect } from 'react'
import ReactMarkdown from "react-markdown"

interface AiResponseBoxProps {
  response: string | null
  loading: boolean
}

export default function AiResponseBox({ response, loading }: AiResponseBoxProps) {
  useEffect(() => {
    console.log('response changed:', response)
    console.log('loading is now:', loading)
  }, [response, loading])
  

  if (loading) {
    return (
      <div className="text-white text-lg p-4 rounded-md mt-2">
        Thinking...
      </div>
    )
  }

  if (!response?.trim()) {
    return null
  }

  return (
    <div
      className="
        text-white text-lg p-4 rounded-md mt-2
        whitespace-pre-wrap
        max-h-[65vh] overflow-y-auto
        bg-[#212121]
        scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent
      "
    >
      <ReactMarkdown>{response}</ReactMarkdown>
    </div>
  )
}
