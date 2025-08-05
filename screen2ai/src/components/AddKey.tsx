import { useState } from "react"
import { useNavigate } from "react-router-dom"

type OpenAIModel = {
  id: string;
  object: string;
  created: number;
  owned_by: string;
};

const detectProvider = (key: string): "openai" | "gemini" | "unknown" => {
  if (key.startsWith("sk-")) return "openai";
  if (key.startsWith("AIza")) return "gemini";
  return "unknown";
};

const validateOpenAIKey = async (apiKey: string): Promise<{ valid: boolean; models: string[] }> => {
  try {
    const res = await fetch("https://api.openai.com/v1/models", {
      headers: { Authorization: `Bearer ${apiKey}` }
    });

    if (!res.ok) return { valid: false, models: [] };

    const data = await res.json();
    const models = (data.data as OpenAIModel[]).map((m) => m.id);
    return { valid: true, models };
  } catch (e) {
    console.error("OpenAI validation error:", e);
    return { valid: false, models: [] };
  }
};


//TODO: validate Gemini Key 2


export default function AddKey() {
  const [apiKey, setApiKey] = useState("")
  const [message, setMessage] = useState("")
  const navigate = useNavigate() 
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const provider = detectProvider(apiKey);

    if (provider !== "openai") {
      setMessage("Unsupported or unknown API key format.");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    const { valid, models } = await validateOpenAIKey(apiKey);

    if (!valid) {
      setMessage("Invalid API key.");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    if (typeof chrome !== "undefined" && chrome.storage?.local) {
      chrome.storage.local.set({ apiKey, provider, models }, () => {
        setMessage("Key saved locally.");
        navigate("/");
      });
    } else {
      console.warn("Chrome storage not available.");
      setMessage("Failed to save key. Not in extension context.");
      setTimeout(() => setMessage(""), 3000);
    }
  };
  

  return (
    //edit this to move it up:
    <div className="bg-[#212121] py-16 sm:py-30">
      <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden bg-[#212121] px-6 py-24  sm:rounded-3xl sm:px-24 xl:py-32">
          <h2 className="mx-auto max-w-3xl text-center text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Your data never leaves your device.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-center text-lg text-gray-300">
            Not sure about it? All of our code is public: [insert GitHub link]
          </p>
          <p className="mx-auto mt-6 max-w-lg text-center text-lg text-gray-300">
            We currently support Gemini and OpenAI keys.
          </p>
          <p className="mx-auto mt-6 max-w-lg text-center text-lg text-gray-300">
            You can delete or change your key at any time.
          </p>
          <p className="mx-auto mt-6 max-w-lg text-center text-lg text-green-300">
            {message}
          </p>
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 flex flex-col items-center max-w-md gap-y-4"
          >
            <input
              id="api-key"
              name="key"
              type="text"
              required
              placeholder="API key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full rounded-md bg-white/5 px-3.5 py-2 text-base text-white outline-1 outline-white/10 placeholder:text-gray-400 focus:outline-2 focus:outline-white sm:text-sm/6"
            />

       
            <button
              type="submit"
              className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Save Key
            </button>

            {message && <p className="text-green-400 text-sm mt-2">{message}</p>}
          </form>

          <svg
            viewBox="0 0 1024 1024"
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -z-10 size-256 -translate-x-1/2"
          >
            <circle
              r={512}
              cx={512}
              cy={512}
              fill="url(#759c1415-0410-454c-8f7c-9a820de03641)"
              fillOpacity="0.7"
            />
            <defs>
              <radialGradient
                r={1}
                cx={0}
                cy={0}
                id="759c1415-0410-454c-8f7c-9a820de03641"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(512 512) rotate(90) scale(512)"
              >
                <stop stopColor="#212121" />
                <stop offset={1} stopColor="#303030" stopOpacity={0} />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  )
}
