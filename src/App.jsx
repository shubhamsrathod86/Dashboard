import { useState } from 'react'
import './App.css'
import Dashboard from './assets/componant/Dashboard.jsx'
import Login from './assets/componant/Login.jsx'
import Products from './assets/componant/Products.jsx'
import { BrowserRouter, Route, Routes, Link, Navigate } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        {/* Navbar - Moved to top */}
        <nav className="bg-white shadow-lg h-16 fixed top-0 right-0 left-0 z-50">
          <div className="max-w-7xl mx-auto px-4 h-full">
            <div className="flex justify-between items-center h-full">
              <div className="flex items-center">
                <span className="text-xl font-semibold text-gray-800">Dashboard</span>
              </div>
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-700 hover:text-gray-900 font-medium">Login</Link>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-700">User</span>
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>

        <div className="flex pt-16"> 
          {/* Sidebar */}
          <div className="w-64 bg-white shadow-lg min-h-screen fixed">
            <div className="p-4">
              <nav className="space-y-2">
                <Link to="/dashboard" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
                  <div className="flex items-center">
                    <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    Dashboard
                  </div>
                </Link>
                <Link to="/products" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
                  <div className="flex items-center">
                    <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    Products
                  </div>
                </Link>
              </nav>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 ml-64">
            <main className="p-6">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/products" element={<Products />} />
                <Route path="/" element={<Navigate to="/login" replace />} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
