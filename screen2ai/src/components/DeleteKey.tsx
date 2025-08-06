import { useState } from "react"
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from "framer-motion"
import SuccessToast from './SuccessToast'
import { ArrowLeftIcon } from '@heroicons/react/24/solid'
export default function DeleteKey() {
  const [message, setMessage] = useState("")
  const [ErrorMessage, setErrorMessage] = useState("")
  const [showSuccess, setShowSuccess] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  
  const navigate = useNavigate()

  const handleDelete = () => {
    if (typeof chrome !== "undefined" && chrome.storage?.local) {
      chrome.storage.local.remove(["apiKey", "provider", "models"], () => {
        setMessage("Key was deleted succesfully")
        setShowSuccess(true)
        setTimeout(() => navigate("/"),3000)
      })
    } else {
      console.warn("Chrome storage not available.")
      setErrorMessage("Failed to remove key. Not in extension context.")
    }
  }

  return (
    <div className="bg-[#212121] min-h-screen flex items-center justify-center overflow-hidden translate-y-[-40px]">
    <div className="w-full max-w-7xl px-6 lg:px-8">
      <div className="relative isolate bg-[#212121] px-6 py-12 sm:rounded-3xl sm:px-24 xl:py-24">
      <div className="fixed top-[54px] left-0 right-0 z-10 pointer-events-none">
  <Link
    to="/"
    className="pointer-events-auto flex items-center px-4 py-3 text-white text-sm hover:text-gray-300"
  >
    <ArrowLeftIcon className="w-5 h-5 mr-1" />
    Home
  </Link>
</div>  
          <h2 className="mx-auto max-w-3xl text-center text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            All keys are stored securely in your browser.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-center text-lg text-gray-300">
            Not sure about it? All of our code is public: [insert GitHub link]
          </p>
          <p className="mx-auto mt-6 max-w-lg text-center text-lg text-gray-300">
            No servers involved — all processing happens locally.
          </p>
          <p className="mx-auto mt-6 max-w-lg text-center text-lg text-gray-300">
            You’re in full control. Delete your key anytime.
          </p>
          <p className="mx-auto mt-6 max-w-lg text-center text-lg text-red-300">
            {ErrorMessage}
          </p>

          <div className="mx-auto mt-10 flex flex-col items-center max-w-md gap-y-4">
            <button
              type="button"
              onClick={() => setShowConfirm(true)}
              className="cursor-pointer rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-gray-900 hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Delete API Key
            </button>

          </div>
          <SuccessToast
  show={showSuccess}
  message={message}
  onClose={() => setShowSuccess(false)}
/>
          <AnimatePresence>
  {showConfirm && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.20 }}
        className="bg-[#303030] w-[30rem] p-6 rounded-xl shadow-2xl text-white"
      >
        <h2 className="text-lg font-semibold mb-4">Are you sure?</h2>
        <p className="text-sm text-gray-300 mb-6">
          This will delete your API key from local storage.
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={() => setShowConfirm(false)}
            className="cursor-pointer px-4 py-2 text-sm rounded-md bg-gray-700 hover:bg-gray-600"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              handleDelete()
              setShowConfirm(false)
            }}
            className=" cursor-pointer px-4 py-2 text-sm rounded-md bg-red-600 hover:bg-red-500"
          >
            Yes, Delete
          </button>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>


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
