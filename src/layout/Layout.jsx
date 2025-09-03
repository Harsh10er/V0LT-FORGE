import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Layout = ({ children }) => {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: '📊' },
    { name: 'Live Monitor', href: '/live-monitor', icon: '⚡' },
    { name: 'Log Session', href: '/log-session', icon: '📝' },
    { name: 'History', href: '/history', icon: '📈' },
    { name: 'My Rig', href: '/my-rig', icon: '🖥️' },
  ]

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-16'} transition-all duration-300 bg-white border-r border-gray-200 h-full`}>
        <div className="p-4">
          <div className="flex items-center">
            <div className="voltforge-gradient w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold">
              VF
            </div>
            {sidebarOpen && (
              <h1 className="ml-3 text-xl font-bold text-gray-800">VoltForge</h1>
            )}
          </div>
        </div>
        
        <nav className="mt-8">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors duration-200 ${isActive ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' : ''}`}
              >
                <span className="text-xl">{item.icon}</span>
                {sidebarOpen && (
                  <span className="ml-3 font-medium">{item.name}</span>
                )}
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-md hover:bg-gray-100"
            >
              <span className="text-xl">☰</span>
            </button>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Welcome to VoltForge</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 bg-gray-50 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout
