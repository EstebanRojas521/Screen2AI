import { useEffect } from 'react'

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

  if (!response?.trim()){
    return null
  } else{
    console.log("Sup")
  }

  return (
    <div className="text-white text-lg p-4 rounded-md mt-2 whitespace-pre-wrap">
      {response}
    </div>
  )
}
