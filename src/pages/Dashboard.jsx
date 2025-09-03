import { useState, useEffect } from 'react'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalSessions: 0,
    totalPlaytime: '0h 0m',
    averageFPS: 0,
    currentPower: 0
  })

  const [recentSessions, setRecentSessions] = useState([])

  useEffect(() => {
    // Simulate loading data
    setStats({
      totalSessions: 42,
      totalPlaytime: '127h 34m',
      averageFPS: 144,
      currentPower: 350
    })

    setRecentSessions([
      { id: 1, game: 'Cyberpunk 2077', duration: '2h 15m', fps: 120, power: 380 },
      { id: 2, game: 'Elden Ring', duration: '1h 45m', fps: 60, power: 320 },
      { id: 3, game: 'Valorant', duration: '3h 20m', fps: 300, power: 280 },
    ])
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Monitor your gaming performance and power consumption</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <span className="text-2xl">🎮</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Sessions</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalSessions}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <span className="text-2xl">⏱️</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Playtime</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalPlaytime}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <span className="text-2xl">📊</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Average FPS</p>
              <p className="text-2xl font-bold text-gray-900">{stats.averageFPS}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-lg">
              <span className="text-2xl">⚡</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Current Power</p>
              <p className="text-2xl font-bold text-gray-900">{stats.currentPower}W</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Sessions */}
      <div className="voltforge-card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Sessions</h2>
        <div className="space-y-3">
          {recentSessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-lg">🎮</span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{session.game}</h3>
                  <p className="text-sm text-gray-600">{session.duration}</p>
                </div>
              </div>
              <div className="flex items-center space-x-6 text-sm">
                <div className="text-center">
                  <p className="font-medium text-gray-900">{session.fps}</p>
                  <p className="text-gray-600">FPS</p>
                </div>
                <div className="text-center">
                  <p className="font-medium text-gray-900">{session.power}W</p>
                  <p className="text-gray-600">Power</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
