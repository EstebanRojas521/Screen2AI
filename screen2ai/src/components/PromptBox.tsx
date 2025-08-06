/// <reference types="chrome" />
import {
  PaperAirplaneIcon,
  XCircleIcon,
  CubeIcon
} from "@heroicons/react/20/solid";
import { useState,useEffect } from "react";
import TextareaAutosize from "react-textarea-autosize";
import { motion } from 'framer-motion'
import { Link } from "react-router-dom"

interface PasteImageProps {
  images: string[];
  setImages: React.Dispatch<React.SetStateAction<string[]>>;
}

interface Props {
  onSubmit: (question: string, images: string[]) => void
}

const PasteImage = ({ images, setImages }: PasteImageProps) => {
  if (images.length === 0) return null;

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {images.map((image, index) => (
        <div key={index} className="relative inline-block">
          <img
            src={image}
            alt={`Pasted ${index}`}
            className="w-40 h-40 object-contain border-2 border-gray-400 rounded-lg"
          />
          <button
            onClick={() => removeImage(index)}
            className="absolute -top-3 -right-3 text-white p-1 rounded-full hover:bg-red-600 cursor-pointer transition"
            title="Remove image"
          >
            <XCircleIcon className="size-6" />
          </button>
        </div>
      ))}
    </div>
  );
};

const ScreenShotButton = ({ handleScreenshot }: { handleScreenshot: () => void }) => {
  return (
    <div className="absolute -top-12 right-4 z-20 bg-[#303030] text-white  px-3 pb-1 pt-2 rounded-t-2xl  cursor-auto">
      <button
        onClick={handleScreenshot}
        className="font-inter bg-[#212121] text-gray-200 px-3 py-1 rounded-md text-lg hover:bg-black shadow cursor-pointer"
      >
        Take Screenshot
      </button>
    </div>
  );
};



export default function PromptBox({ onSubmit }: Props) {
  const [input, setInput] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [showLimitWarning, setShowLimitWarning] = useState(false);
  const [showSiteSSnotAllowed, setShowSiteSSnotAllowed] = useState(false);
  const handlePaste = (e: React.ClipboardEvent) => {
    if (images.length >= 5) {
      setShowLimitWarning(true);
      setTimeout(() => setShowLimitWarning(false), 5000);
      return;
    }
  
    const items = e.clipboardData.items;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
            const result = reader.result;
            if (typeof result === "string") {
              setImages((prev) => [...prev, result]); 
            } else {
              console.warn("Failed to convert image to base64.");
            }
          };
          reader.readAsDataURL(file); 
        }
        return;
      }
    }
  };
  useEffect(() => {
    console.log("🔁 App mounted");
  }, []);
  const handleScreenshot = async () => {
    try {
      const imageDataUrl = await new Promise<string>((resolve) => {
        chrome.runtime.sendMessage({ type: "TAKE_SCREENSHOT" }, (res) => {
          if (chrome.runtime.lastError) {
            console.error("📛 Screenshot failed:", chrome.runtime.lastError.message);
            resolve(""); // Prevent crash
          } else {
            resolve(res);
          }
        });
      });
  
      if (images.length < 6) {
        if (imageDataUrl && imageDataUrl.startsWith("data:image/")) {
          setImages((prev) => [...prev, imageDataUrl]);
          setShowLimitWarning(false);
        } else {
          setShowSiteSSnotAllowed(true);
          console.warn("Screenshot is not a valid image URL:", imageDataUrl?.slice(0, 30));
        }
      } else {
        setShowLimitWarning(true);
        setTimeout(() => setShowLimitWarning(false), 3000);
      }
    } catch (err) {
      console.error("❌ Unexpected error in handleScreenshot:", err);
    }
  };
  


  return (
    <form action="#" className="relative">
      {/* Prompt container */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed bottom-0 left-0 w-full p-4 z-10 bg-[#303030] text-white font-sans text-lg rounded-2xl"
      >
        {showLimitWarning && (
          <div className="font-sans text-red-400 text-lg mt-2 transition-opacity">
            Max 6 screenshots allowed. Remove one to continue.
          </div>
        )}
        {showSiteSSnotAllowed && (
          <div className="font-sans text-red-400 text-lg mt-2 transition-opacity">
            Screenshots not allowed in this site.
          </div>
        )}

        
  
        <ScreenShotButton handleScreenshot={handleScreenshot} />
        <PasteImage images={images} setImages={setImages} />
  
        <div className="flex flex-col gap-2 z-10">
          <TextareaAutosize
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onPaste={handlePaste}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                setInput("")
                setImages([])
                onSubmit(input.trim(), images)
              }
            }}
            minRows={1}
            maxRows={7}
            placeholder="Ask away..."
            className="w-full resize-none px-3 py-2 pr-4 rounded-md
                       text-white text-sm placeholder:text-gray-400
                       focus:outline-none overflow-y-auto max-h-60"
          />
  
          <div className="flex items-center justify-between px-1">


        

            {/* <button
              type="button"
              className="flex order-first text-sm text-gray-400 hover:text-gray-200 cursor-pointer"
            >
              <PaperClipIcon className="mr-2 size-5" />
              Atach File
            </button> */}


            <Link
  to="/displayModels"
  className="flex order-first text-sm text-gray-400 hover:text-gray-200 cursor-pointer"
>
  <CubeIcon className="mr-2 size-5" />
  Models
</Link>

  
            <button type="submit" className="focus:outline-none group">
              <PaperAirplaneIcon
                className={`size-5 transition duration-200 cursor-pointer ${
                  input.trim() === ""
                    ? "text-gray-400 group-hover:text-white"
                    : "text-white"
                }`}
              />
            </button>
          </div>
        </div>
      </motion.div>
    </form>
  )
}
