import React, { useState } from 'react'
import Navigation from './components/Navigation'
import HomePage from './components/HomePage'
import SignUpPage from './components/SignUpPage'
import LoginPage from './components/LoginPage'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />
      case 'signup':
        return <SignUpPage />
      case 'login':
        return <LoginPage />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <div className="container mx-auto px-4 py-8">{renderPage()}</div>
    </div>
  )
}