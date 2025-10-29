import React from 'react'

export default function HomePage() {
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-bold text-gray-800 mb-4">
        Welcome to User Registration System
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        A secure and simple way to manage user accounts
      </p>
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-semibold mb-4">Features</h2>
        <ul className="text-left space-y-3 text-gray-700">
          <li className="flex items-start">
            <span className="text-green-500 mr-2">✓</span>
            Secure user registration with password hashing
          </li>
          <li className="flex items-start">
            <span className="text-green-500 mr-2">✓</span>
            Email validation and duplicate checking
          </li>
          <li className="flex items-start">
            <span className="text-green-500 mr-2">✓</span>
            Responsive and accessible interface
          </li>
          <li className="flex items-start">
            <span className="text-green-500 mr-2">✓</span>
            Built with React and NestJS
          </li>
        </ul>
      </div>
    </div>
  )
}

