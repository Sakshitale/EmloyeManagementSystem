import React from 'react'

function Footer() {
  return (
    <div>
      <footer className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white mt-0.5 py-6 shadow-inner">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h3 className="text-lg font-semibold mb-2">Employee Management System</h3>
        <p className="text-sm opacity-90 mb-4">
          © {new Date().getFullYear()} All rights reserved 
        </p>

        <div className="flex justify-center space-x-6">
          <a
            href="#"
            className="hover:text-yellow-300 transition-colors duration-300"
          >
            About
          </a>
          <a
            href="#"
            className="hover:text-yellow-300 transition-colors duration-300"
          >
            Contact
          </a>
          <a
            href="#"
            className="hover:text-yellow-300 transition-colors duration-300"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
    </div>
  )
}

export default Footer
