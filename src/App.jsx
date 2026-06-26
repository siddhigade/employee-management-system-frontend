import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import FooterComponent from './components/FooterComponent'
import HeaderComponent from './components/HeaderComponent'
import EmployeeComponent from './components/EmployeeComponent'
import LoginComponent from './components/LoginComponent'
import ChatComponent from './components/ChatComponent'

function App() {
  return (
    <>
      <BrowserRouter>
        <HeaderComponent />
        <Routes>
          {/* ✅ Login on root */}
          <Route path="/" element={<LoginComponent />} />
          
          {/* ✅ All other routes flat, no nesting */}
          
          <Route path="/employee" element={<ListEmployeeComponent />} />
          <Route path="/add-employee" element={<EmployeeComponent />} />
          <Route path="/edit-employee/:id" element={<EmployeeComponent />} />
          <Route path="/chat" element={
    <ChatComponent />
} />

        </Routes>
        <FooterComponent />
      </BrowserRouter>
    </>
  );
}
export default App
