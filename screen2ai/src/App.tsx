import { HashRouter, Routes, Route } from "react-router-dom"
import { RootLayoutMinimal } from './components/Menu'
// import AiInterface from './components/AiInterface'
import AddKey from './components/AddKey' // You'll create this next
import DeleteKey from "./components/DeleteKey"
import DisplayModels from "./components/DisplayModels"
import AiInterface from "./components/AiInterface"

const App = () => {
  return (
    <div className="bg-[#212121] max-h-screen overflow-hidden">
      
      <HashRouter>
        <RootLayoutMinimal>
          <Routes>
            <Route path="/" element={<AiInterface />} />
            <Route path="/addKey" element={<AddKey />} />
            <Route path="/deleteKey" element={<DeleteKey />} />
            <Route path="/displayModels" element={<DisplayModels />} />
          </Routes>
        </RootLayoutMinimal>
      </HashRouter>
    </div>
  )
}

export default App
