/// <reference types="chrome" />
import {
  PaperClipIcon,
  PaperAirplaneIcon,
  XCircleIcon,
} from "@heroicons/react/20/solid";
import { useEffect, useState } from "react";
import TextareaAutosize from "react-textarea-autosize";

interface PasteImageProps {
  image: string | null;
  setImage: (image: string | null) => void;
}

interface Props {
  onSubmit: (question: string) => void
}

const PasteImage = ({ image, setImage }: PasteImageProps) => {
  if (!image) return null;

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
  );
};

export default function PromptBox({ onSubmit }: Props) {
  const [input, setInput] = useState("");
  const [image, setImage] = useState<string | null>(null);

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData.items;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          setImage(URL.createObjectURL(file));
        }
        return;
      }
    }
  };

  const handleScreenshot = async () => {
    try {
      const imageDataUrl = await new Promise<string>((resolve, reject) => {
        chrome.runtime.sendMessage({ type: 'TAKE_SCREENSHOT' }, (res) => {
          if (chrome.runtime.lastError) {
            reject(chrome.runtime.lastError)
          } else {
            resolve(res)
          }
        })
      })
      setImage(imageDataUrl)
    } catch (err) {
      console.error('Failed to take screenshot:', err)
    }
  }

  useEffect(() => {
    chrome.runtime.onMessage.addListener((msg) => {
      if (msg.type === 'SCREENSHOT_FROM_COMMAND') {
        setImage(msg.dataUrl) // ← your existing image state
      }
    })
  }, [])

  // const handleSubmit = async () => {
  //   if (!input.trim() && !image) return;
  //   const result = await submitPrompt(input, image);
  //   console.log(result);
  //   setInput("");
  //   setImage(null);
  // };

  return (
    <form action="#" className="relative">
      <div className="fixed bottom-0 left-0 w-full p-4 bg-[#303030] text-white font-sans text-lg rounded-2xl">
        <PasteImage image={image} setImage={setImage} />
        <div className="flex flex-col gap-2">
          {/* Textarea */}
          <button
          onClick={handleScreenshot}
          className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-black"
          >
          Screenshot
          </button>
          <TextareaAutosize
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onPaste={handlePaste}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                setInput('')
                setImage(null)
                onSubmit(input.trim());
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
          {/* Action buttons */}
          <div className="flex items-center justify-between px-1">
            <button
              type="button"
              className="flex items-center text-sm text-gray-400 hover:text-gray-200"
            >
              <PaperClipIcon className="mr-2 size-5" />
              Atac
            </button>
            <button type="submit" className="text-white focus:outline-none">
              <PaperAirplaneIcon
                className={`size-5 transition-opacity duration-200 ${
                  input.trim() === "" ? "opacity-50" : "opacity-100"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
