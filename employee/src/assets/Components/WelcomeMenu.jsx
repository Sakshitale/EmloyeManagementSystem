import React from 'react'

function WelcomeMenu() {
  return (
    <div>
      <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center" >
   
        <div className="text-2xl font-bold tracking-wide">
          Employee
        </div>

        <div className="flex space-x-4">
          <a
            href="/login"
            className="px-4 py-2 rounded-lg bg-white text-indigo-700 font-semibold hover:bg-yellow-300 hover:text-black transition-all duration-300"
          >
            Login
          </a>
          <a
            href="/register"
            className="px-4 py-2 rounded-lg bg-transparent border border-white hover:bg-white hover:text-indigo-700 font-semibold transition-all duration-300"
          >
            Register
          </a>
        </div>
      </div>
    </nav>

    </div>
  )
}

export default WelcomeMenu
