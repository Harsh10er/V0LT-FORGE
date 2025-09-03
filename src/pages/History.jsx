import { useState, useEffect } from 'react'

const History = () => {
  const [sessions, setSessions] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    // Simulate loading session history
    setSessions([
      {
        id: 1,
        game: 'Cyberpunk 2077',
        date: '2024-01-15',
        duration: '2.5h',
        fps: 120,
        power: 380,
        notes: 'Ultra settings, ray tracing enabled'
      },
      {
        id: 2,
        game: 'Elden Ring',
        date: '2024-01-14',
        duration: '1.75h',
        fps: 60,
        power: 320,
        notes: 'Max settings, stable performance'
      },
      {
        id: 3,
        game: 'Valorant',
        date: '2024-01-13',
        duration: '3.2h',
        fps: 300,
        power: 280,
        notes: 'Competitive session'
      },
      {
        id: 4,
        game: 'The Witcher 3',
        date: '2024-01-12',
        duration: '4.1h',
        fps: 90,
        power: 350,
        notes: 'Next-gen update, beautiful graphics'
      },
      {
        id: 5,
        game: 'Counter-Strike 2',
        date: '2024-01-11',
        duration: '2.8h',
        fps: 240,
        power: 300,
        notes: 'Tournament practice'
      }
    ])
  }, [])

  const filteredSessions = filter === 'all' 
    ? sessions 
    : sessions.filter(session => session.game.toLowerCase().includes(filter.toLowerCase()))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Session History</h1>
        <p className="text-gray-600 mt-2">View and analyze your past gaming sessions</p>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Filter by game:</label>
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Search games..."
          />
        </div>
      </div>

      {/* Sessions List */}
      <div className="space-y-4">
        {filteredSessions.map((session) => (
          <div key={session.id} className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🎮</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{session.game}</h3>
                  <p className="text-sm text-gray-600">{session.date} • {session.duration}</p>
                  {session.notes && (
                    <p className="text-sm text-gray-500 mt-1">{session.notes}</p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-8 text-sm">
                <div className="text-center">
                  <p className="font-semibold text-gray-900">{session.fps}</p>
                  <p className="text-gray-600">FPS</p>
                </div>
                <div className="text-center">
                  <p className="font-semibold text-gray-900">{session.power}W</p>
                  <p className="text-gray-600">Power</p>
                </div>
                <div className="text-center">
                  <p className="font-semibold text-gray-900">
                    {Math.round((session.power * parseFloat(session.duration)) / 1000 * 100) / 100}
                  </p>
                  <p className="text-gray-600">kWh</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredSessions.length === 0 && (
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 text-center py-12">
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No sessions found</h3>
          <p className="text-gray-600">Try adjusting your filter or log a new session.</p>
        </div>
      )}
    </div>
  )
}

export default History
