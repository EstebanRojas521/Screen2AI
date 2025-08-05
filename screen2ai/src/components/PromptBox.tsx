/// <reference types="chrome" />
import {
  PaperClipIcon,
  PaperAirplaneIcon,
  XCircleIcon,
} from "@heroicons/react/20/solid";
import { useState } from "react";
import TextareaAutosize from "react-textarea-autosize";
// import DropdownModels from "./DropdownModels";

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
            className="absolute -top-3 -right-3 text-white p-1 rounded-full hover:bg-red-600 transition"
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
        className="font-inter bg-[#212121] text-gray-200 px-3 py-1 rounded-md text-lg hover:bg-black shadow"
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
              setImages((prev) => [...prev, result]); // ✅ base64 string like data:image/png;base64,...
            } else {
              console.warn("Failed to convert image to base64.");
            }
          };
          reader.readAsDataURL(file); // ✅ triggers onloadend
        }
        return;
      }
    }
  };
  
  const handleScreenshot = async () => {
    try {
      const imageDataUrl = await new Promise<string>((resolve, reject) => {
        chrome.runtime.sendMessage({ type: "TAKE_SCREENSHOT" }, (res) => {
          if (chrome.runtime.lastError) {
            reject(chrome.runtime.lastError);
          } else {
            resolve(res);
          }
        });
      });

      if (images.length < 5) {
        if (imageDataUrl.startsWith("data:image/")) {
          setImages((prev) => [...prev, imageDataUrl]); // ✅ Already base64
          setShowLimitWarning(false);
        } else {
          console.warn("⚠️ Screenshot is not a valid data URL:", imageDataUrl.slice(0, 30));
        }
      } else {
        setShowLimitWarning(true);
        setTimeout(() => setShowLimitWarning(false), 3000);
      }
    } catch (err) {
      console.error("Failed to take screenshot:", err);
    }
  };


  return (
    <form action="#" className="relative">
        {/* <ScreenShotButton handleScreenshot={handleScreenshot}></ScreenShotButton> */}
        {/* Prompt container */}
      <div className="fixed bottom-0 left-0 w-full p-4  z-10 bg-[#303030] text-white font-sans text-lg rounded-2xl">
      {showLimitWarning && (
    <div className="font-sans text-red-400 text-lg mt-2 transition-opacity">
      Max 4 screenshots allowed. Remove one to continue.
    </div>
  )}
      <ScreenShotButton handleScreenshot={handleScreenshot}></ScreenShotButton>
        <PasteImage images={images} setImages={setImages} />
        <div className="flex flex-col gap-2 z-10">
          {/* Textarea */}
          <TextareaAutosize
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onPaste={handlePaste}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                setInput('')
                setImages([])
                onSubmit(input.trim(),images);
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
      
         
    {/* <DropdownModels /> */}
  
            <button
              type="button"
              className="flex order-first text-sm text-gray-400 hover:text-gray-200"
            >
              <PaperClipIcon className="mr-2 size-5" />
              Atach File
            </button>
            
         
   
            <button type="submit" className="focus:outline-none group">
  <PaperAirplaneIcon
    className={`size-5 transition duration-200 ${
      input.trim() === ''
        ? 'text-gray-400 group-hover:text-white'
        : 'text-white'
    }`}
  />
</button>
          </div>
        </div>
      </div>
    </form>
  );
}
