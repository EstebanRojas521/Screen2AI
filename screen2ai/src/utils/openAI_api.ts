
const getModel = async (): Promise<string> => {
  return new Promise((resolve) => {
    if (typeof chrome !== "undefined" && chrome.storage?.local) {
      chrome.storage.local.get(["modelSelected"], (result) => {
        resolve(result.modelSelected || "gpt-4o"); // default if not set
      });
    } else {
      resolve("gpt-4o");
    }
  });
};

export const submitOpenAIPrompt = async (text: string, images: string[]) => {
    const model = await getModel();
    console.log(' Text:', text)
    console.log('Images:', images.map(img => img.substring(0, 100) + '...'))
  
    const OPENAI_API_KEY = await new Promise<string>((resolve, reject) => {
      if (typeof chrome !== "undefined" && chrome.storage?.local) {
        chrome.storage.local.get(["apiKey"], (result) => {
          if (chrome.runtime.lastError) {
            reject(chrome.runtime.lastError)
          } else {
            resolve(result.apiKey)
          }
        })
      } else {
        reject(new Error("Chrome storage not available"))
      }
    })
  
    const imageContent = images.map((img) => ({
      type: "image_url",
      image_url: {
        url: `data:image/png;base64,${img}`
      }
    }))
  
    const payload = {
      model: model,
      messages: [
        {
          role: "user",
          content: [
            ...imageContent,
            {
              type: "text",
              text: text
            }
          ]
        }
      ],
      max_tokens: 1000
    }
  
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    })
  
    if (!res.ok) {
      const err = await res.text()
      throw new Error(`OpenAI API error: ${res.status} ${err}`)
    }
  
    const data = await res.json()
    return {
      message: data.choices[0]?.message?.content || 'No response'
    }
  }
  