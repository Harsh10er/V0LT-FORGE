import { useState, useEffect } from 'react'

const LiveMonitor = () => {
  const [metrics, setMetrics] = useState({
    fps: 0,
    power: 0,
    temperature: 0,
    gpuUsage: 0,
    cpuUsage: 0
  })

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      setMetrics({
        fps: Math.floor(Math.random() * 200) + 60,
        power: Math.floor(Math.random() * 200) + 200,
        temperature: Math.floor(Math.random() * 20) + 60,
        gpuUsage: Math.floor(Math.random() * 100),
        cpuUsage: Math.floor(Math.random() * 100)
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Live Monitor</h1>
        <p className="text-gray-600 mt-2">Real-time performance and power monitoring</p>
      </div>

      {/* Live Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">{metrics.fps}</div>
            <p className="text-gray-600">FPS</p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${Math.min((metrics.fps / 200) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-red-600 mb-2">{metrics.power}W</div>
            <p className="text-gray-600">Power Consumption</p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-red-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${Math.min((metrics.power / 500) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-600 mb-2">{metrics.temperature}°C</div>
            <p className="text-gray-600">Temperature</p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-orange-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${Math.min((metrics.temperature / 100) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">{metrics.gpuUsage}%</div>
            <p className="text-gray-600">GPU Usage</p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${metrics.gpuUsage}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">{metrics.cpuUsage}%</div>
            <p className="text-gray-600">CPU Usage</p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${metrics.cpuUsage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Indicator */}
      <div className="voltforge-card">
        <div className="flex items-center justify-center space-x-4">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-lg font-medium text-gray-900">Live Monitoring Active</span>
        </div>
      </div>
    </div>
  )
}

export default LiveMonitor