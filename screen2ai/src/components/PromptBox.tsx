import { PaperClipIcon, PaperAirplaneIcon, XCircleIcon} from '@heroicons/react/20/solid'
import { useState } from 'react';
import { submitPrompt } from '../utils/api'
import TextareaAutosize from 'react-textarea-autosize'

interface PasteImageProps {
  image: string | null;
  setImage: (image: string | null) => void;
}

const PasteImage = ({ image, setImage }: PasteImageProps) => {
  if (!image) return null

  return (
    <div className="relative mt-2 inline-block">
      <img
        src={image}
        alt="Pasted"
        className="w-40 h-40 object-contain border-gray-  border-2 rounded-lg"
      />
      <button
        onClick={() => setImage(null)}
        className="absolute -top-4 -right-5  text-white p-1 rounded-full hover:bg-red-600 transition"
        title="Remove image"
      >
        <XCircleIcon className="size-8" />
      </button>
    </div>
  )
}





export default function PromptBox() {
  const [input, setInput] = useState('')
  const [image, setImage] = useState<string | null>(null)


  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData.items
    for (const item of items) {
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile()
        if (file) {
          setImage(URL.createObjectURL(file))
        }
        return
      }
    }
  }

  const handleSubmit = async () => {
    if (!input.trim() && !image) return
    const result = await submitPrompt(input, image)
    console.log(result)
    setInput('')
    setImage(null)
  }





  return (
    <form action="#" className="relative">
      <div
        className="fixed bottom-0 left-0 w-full p-4 bg-[#303030] text-white font-sans text-lg rounded-2xl"
      >
         <PasteImage image={image} setImage={setImage} />
        <div className="flex flex-col gap-2">
          {/* Textarea */}
          <TextareaAutosize
  value={input}
  onChange={(e) => setInput(e.target.value)}
  onPaste={handlePaste}
  onKeyDown={(e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }}
  
  minRows={1}
  maxRows={7}
  placeholder="Ask away..."
  className="
  w-full resize-none px-3 py-2 pr-4 rounded-md
  text-white text-sm placeholder:text-gray-400
  focus:outline-none overflow-y-auto max-h-60
"
/>
          {/* Actiodsn buttons */}
          <div className="flex items-center justify-between px-1">
            <button
              type="button"
              className="flex items-center text-sm text-gray-400 hover:text-gray-200"
            >
              <PaperClipIcon className="mr-2 size-5" />
              Atac
            </button>
            <button
              type="submit"
              className="text-white focus:outline-none"
            >
              <PaperAirplaneIcon  className={`size-5 transition-opacity duration-200 ${
            input.trim() === '' ? 'opacity-50' : 'opacity-100'
          }`} />
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

  

  