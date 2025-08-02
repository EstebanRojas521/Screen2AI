import { RootLayoutMinimal } from './components/Menu' // Adjust path as needed
import AiInterface from './components/AiInterface'
const App = () => {
  return (
    <div className="bg-[#212121] min-h-screen">
    <RootLayoutMinimal>
      <AiInterface />
    </RootLayoutMinimal>
    </div>
  )
}

export default App
