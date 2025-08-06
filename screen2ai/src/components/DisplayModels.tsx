import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeftIcon } from '@heroicons/react/24/solid'
import { motion, AnimatePresence } from 'framer-motion'
export default function DisplayModels() {
  const [labels, setLabels] = useState<{ name: string; value: string | null }[]>([
    { name: 'Unlabelled', value: null },
  ])
  const [selectedModel, setSelectedModel] = useState<string | null>(null)

  useEffect(() => {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.get(['models', 'modelSelected'], (result) => {
        const storedModels = result.models ?? []
        const selected = result.modelSelected ?? null

        const dynamicLabels = storedModels
        .filter((model: string) => model.trim().toLowerCase() !== 'unlabelled')
        .map((model: string) => ({
          name: model,
          value: model.toLowerCase().replace(/\s+/g, '-'),
        }))
      
      setLabels(dynamicLabels)
        setSelectedModel(selected)
      })
    }
  }, [])

  const handleSelect = (modelName: string) => {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.set({ modelSelected: modelName }, () => {
        setSelectedModel(modelName)
      })
    }
  }

  return (
    <div className="relative h-screen bg-[#212121]">
      {/* Header fijo */}
      <div className="fixed top-[85px] left-0 right-0 z-10 pointer-events-none">
  <Link
    to="/"
    className="pointer-events-auto flex items-center px-4 py-3 text-white text-sm hover:text-gray-300"
  >
    <ArrowLeftIcon className="w-5 h-5 mr-1" />
    Home
  </Link>
</div>

      {/* Contenido scrollable debajo del header */}
      <div className="mt-16 h-full overflow-y-auto px-4 pb-6">
        <ul role="list" className="divide-y divide-[#303030]">
        <AnimatePresence>
  {labels.map((model) => {
    const isSelected = model.name === selectedModel
    return (
      <motion.li
        key={model.name}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
      >
        <button
          onClick={() => handleSelect(model.name)}
          className={`w-full flex items-center justify-between gap-x-6 py-4 px-3 rounded-md text-left cursor-pointer ${
            isSelected ? 'bg-[#303030]' : ''
          }`}
        >
          <div className="flex min-w-0 gap-x-4">
            <div className="min-w-0 flex-auto">
              <p className="text-md font-bold text-white">{model.name}</p>
            </div>
          </div>

          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold shadow ring-1 ring-inset ${
              isSelected
                ? 'bg-[#212121] text-white ring-[#212121]'
                : 'bg-white text-gray-900 ring-gray-300'
            }`}
          >
            {isSelected ? 'Selected' : 'Select'}
          </span>
        </button>
      </motion.li>
    )
  })}
</AnimatePresence>
        </ul>
      </div>
    </div>
  )
}
