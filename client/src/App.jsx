import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/Landing'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Routes>
          <Route path='/' index element={<LandingPage />} />
        </Routes>
    </>
  )
}

export default App
