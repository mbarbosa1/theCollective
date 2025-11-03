
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LandingLogin from "./pages/login_page";
import './App.css'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingLogin />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
