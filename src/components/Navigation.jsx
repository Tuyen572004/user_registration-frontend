import React from 'react'

export default function Navigation({ currentPage, onNavigate }) {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex gap-4">
        <button
          onClick={() => onNavigate('home')}
          className={`px-4 py-2 rounded transition ${
            currentPage === 'home' ? 'bg-blue-700' : 'hover:bg-blue-500'
          }`}
        >
          Home
        </button>
        <button
          onClick={() => onNavigate('signup')}
          className={`px-4 py-2 rounded transition ${
            currentPage === 'signup' ? 'bg-blue-700' : 'hover:bg-blue-500'
          }`}
        >
          Sign Up
        </button>
        <button
          onClick={() => onNavigate('login')}
          className={`px-4 py-2 rounded transition ${
            currentPage === 'login' ? 'bg-blue-700' : 'hover:bg-blue-500'
          }`}
        >
          Login
        </button>
      </div>
    </nav>
  )
}