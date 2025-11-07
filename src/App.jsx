import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import ProfileForm from './components/ProfileForm'
import Dashboard from './components/Dashboard'

export default function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <NavBar />
        <main>
          <Routes>
            <Route path="/" element={<div><h1>AI Career Guidance</h1><p className="small">Go to Profile tab to add your details</p></div>} />
            <Route path="/profile" element={<ProfileForm />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}