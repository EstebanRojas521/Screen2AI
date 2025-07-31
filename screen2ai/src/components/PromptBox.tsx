import { PaperClipIcon, PaperAirplaneIcon } from '@heroicons/react/20/solid'



export default function PromptBox() {
  return (
    <form action="#" className="relative">
      <div
        className="fixed bottom-0 left-0 w-full p-4 bg-[#303030] text-white font-sans text-lg rounded-2xl"
      >
        <div className="flex flex-col gap-2">
          {/* Textarea */}
          <textarea
            id="description"
            name="description"
            rows={2}
            placeholder="Ask away..."
            className="block w-full resize-none px-3 py-2 rounded-md  text-white placeholder:text-gray-400 focus:outline-none text-sm"
            defaultValue={''}
          />

          {/* Action buttons */}
          <div className="flex items-center justify-between px-1">
            <button
              type="button"
              className="flex items-center text-sm text-gray-400 hover:text-gray-200"
            >
              <PaperClipIcon className="mr-2 size-5" />
              Attach a file
            </button>
            <button
              type="submit"
              className="text-white hover:text-indigo-400 focus:outline-none"
            >
              <PaperAirplaneIcon className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

  

  