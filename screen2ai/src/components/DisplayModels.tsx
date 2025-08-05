import { useState, useEffect } from 'react'

export default function DisplayModels() {
  const [labels, setLabels] = useState<{ name: string; value: string | null }[]>([
    { name: 'Unlabelled', value: null },
  ])
  const [selectedModel, setSelectedModel] = useState<string | null>(null)

  // Load models + selected model from chrome storage
  useEffect(() => {
    if (typeof chrome !== "undefined" && chrome.storage?.local) {
      chrome.storage.local.get(["models", "modelSelected"], (result) => {
        const storedModels = result.models ?? []
        const selected = result.modelSelected ?? null

        const dynamicLabels = storedModels.map((model: string) => ({
          name: model,
          value: model.toLowerCase().replace(/\s+/g, "-"),
        }))

        setLabels((prev) => [...prev, ...dynamicLabels])
        setSelectedModel(selected)
      })
    }
  }, [])

  const handleSelect = (modelName: string) => {
    if (typeof chrome !== "undefined" && chrome.storage?.local) {
      chrome.storage.local.set({ modelSelected: modelName }, () => {
        setSelectedModel(modelName)
      })
    }
  }

  return (
    <div className="px-4 py-6 h-[90vh] overflow-hidden">
      <div className="h-full overflow-y-auto pr-2">
        <ul role="list" className="divide-y divide-gray-100">
          {labels.map((model) => {
            const isSelected = model.name === selectedModel
            return (
              <li
                key={model.name}
                className={`flex items-center justify-between gap-x-6 py-4 px-3 rounded-md ${
                  isSelected ? 'bg-green-100 border border-green-400' : ''
                }`}
              >
                <div className="flex min-w-0 gap-x-4">
                  <div className="size-12 flex-none rounded-full bg-gray-300" />
                  <div className="min-w-0 flex-auto">
                    <p className="text-sm font-semibold text-gray-900">{model.name}</p>
                    <p className="mt-1 truncate text-xs text-gray-500">{model.value}</p>
                  </div>
                </div>
                <button
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold shadow ring-1 ring-inset ${
                    isSelected
                      ? 'bg-green-500 text-white ring-green-600'
                      : 'bg-white text-gray-900 ring-gray-300 hover:bg-gray-50'
                  }`}
                  onClick={() => handleSelect(model.name)}
                >
                  {isSelected ? 'Selected' : 'Select'}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
  
}
