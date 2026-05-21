import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MenuPage } from './pages/MenuPage'
import { QuatroGamePage } from './pages/QuatroGamePage'
import { UnoGamePage } from './pages/UnoGamePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MenuPage />} />
        <Route path="/uno" element={<UnoGamePage />} />
        <Route path="/quatro" element={<QuatroGamePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
