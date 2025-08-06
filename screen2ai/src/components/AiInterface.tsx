import { useState, useEffect } from 'react'
import PromptBox from './PromptBox'
import AiResponseBox from './AiResponseBox'

// import { submitGeminiPrompt } from '../utils/api'
import { submitOpenAIPrompt } from '../utils/openAI_api'

export default function AiInterface() {
  const [loading, setLoading] = useState(false)
  const [answer, setAnswer] = useState<string | null>(null)
  const [hasKey, setHasKey] = useState(false)
 
  useEffect(() => {

    if (typeof chrome !== "undefined" && chrome.storage?.local) {
      chrome.storage.local.get(["apiKey"], (res) => {
        if (res.apiKey && res.apiKey.length > 10) {
          setHasKey(true)
        }
      })
    }
  }, [])

  const askAI = async (question: string, images: string[]) => {
    setLoading(true);
    setAnswer(null);
    console.log("Original images:", images);
    try {
      const cleanImages = images
        .filter((img) => img && !img.startsWith("blob:"))
        .map((img) => img.replace(/^data:image\/\w+;base64,/, ""));
      
      //make if for gemini case
      const res = await submitOpenAIPrompt(question, cleanImages);
      console.log("Clean base64 images:", cleanImages);
      setAnswer(res.message);
    } catch (err) {
      console.error("Error asking AI:", err);
      setAnswer("Something went wrong while contacting the AI.");
    } finally {
      setLoading(false);
    }
  };


  
  if (!hasKey) {
    return (
      <div className="relative h-screen flex items-center justify-center text-white font-sans text-xl">
        {/* Imagen flotante */}
        <img
          src="arrow-transparent.png"
          alt="Curved arrow"
          className="w-35 h-35 absolute -top-[8%] left-[50%] rotate-[-14]"
        />
  
      
        <div className="absolute top-[8%] left-[40%] text-white text-xl font-semibold">
        No API key found. Please add one in settings.
        </div>
  
      </div>
    )
  }
  

  return (
    <div className="flex flex-col h-screen text-white font-sans text-lg">
      {/* Scrollable answer area */}
      <div className="flex-1 overflow-y-auto p-4">
        <AiResponseBox response={answer} loading={loading} />
      </div>

      {/* Prompt input stays at bottom */}
      <div className="w-full p-4 bg-[#303030]">
        <PromptBox onSubmit={askAI}/>
      </div>
    </div>
  )
}


