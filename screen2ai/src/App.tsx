// import { useState } from 'react'
import PromptBox from './components/PromptBox'



const App = () => {
  // const [prompt, setPrompt] = useState('')

// const handleSubmit = (event: React.FormEvent) => {
// event.preventDefault()
// console.log(prompt)
// setPrompt('')
// }

  return (
    <div>
      {/* <InputPrompt prompt={prompt} setPrompt={setPrompt} handleSubmit={handleSubmit} /> */}
      <PromptBox /> 
    </div>
  )
}

export default App
