import { HashRouter, Routes, Route } from "react-router-dom"
import { RootLayoutMinimal } from './components/Menu'
import AiInterface from './components/AiInterface'
import AddKey from './components/AddKey' // You'll create this next

const App = () => {
  return (
    <div className="bg-[#212121] min-h-screen">
      <HashRouter>
        <RootLayoutMinimal>
          <Routes>
            <Route path="/" element={<AiInterface />} />
            <Route path="/addKey" element={<AddKey />} />
          </Routes>
        </RootLayoutMinimal>
      </HashRouter>
    </div>
  )
}

export default App
