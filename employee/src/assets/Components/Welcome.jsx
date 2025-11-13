import React from 'react'
import WelcomeMenu from './WelcomeMenu'
import Footer from './Footer'

function Welcome() {
  return (
    <div>
      <WelcomeMenu />

      <img
        src="https://meramonitor.com/wp-content/uploads/2025/09/employee-management-system.png" 
        alt="Welcome Banner"
        className="w-full h-auto object-cover rounded-b-2xl shadow-lg transition-transform duration-500 mt-0.5"
      />

      <Footer />
    </div>
  )
}

export default Welcome
