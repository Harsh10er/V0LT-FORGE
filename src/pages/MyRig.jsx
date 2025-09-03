import { useState } from 'react'

const MyRig = () => {
  const [rig, setRig] = useState({
    cpu: 'AMD Ryzen 7 5800X',
    gpu: 'NVIDIA RTX 4070',
    ram: '32GB DDR4-3200',
    storage: '1TB NVMe SSD',
    psu: '750W 80+ Gold',
    monitor: '27" 1440p 144Hz'
  })

  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState(rig)

  const handleSave = () => {
    setRig(editData)
    setIsEditing(false)
    alert('Rig configuration updated!')
  }

  const handleCancel = () => {
    setEditData(rig)
    setIsEditing(false)
  }

  const handleChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Rig</h1>
          <p className="text-gray-600 mt-2">Manage your gaming setup configuration</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-4 py-2 rounded-md font-medium transition-colors duration-200 bg-blue-600 text-white hover:bg-blue-700"
        >
          {isEditing ? 'Cancel' : 'Edit Rig'}
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 max-w-4xl">
        {isEditing ? (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Edit Rig Configuration</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CPU
                </label>
                <input
                  type="text"
                  name="cpu"
                  value={editData.cpu}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GPU
                </label>
                <input
                  type="text"
                  name="gpu"
                  value={editData.gpu}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  RAM
                </label>
                <input
                  type="text"
                  name="ram"
                  value={editData.ram}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Storage
                </label>
                <input
                  type="text"
                  name="storage"
                  value={editData.storage}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  PSU
                </label>
                <input
                  type="text"
                  name="psu"
                  value={editData.psu}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monitor
                </label>
                <input
                  type="text"
                  name="monitor"
                  value={editData.monitor}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <button
                onClick={handleCancel}
                className="px-4 py-2 rounded-md font-medium transition-colors duration-200 bg-gray-200 text-gray-800 hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 rounded-md font-medium transition-colors duration-200 bg-blue-600 text-white hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Current Configuration</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🖥️</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">CPU</p>
                  <p className="text-lg font-semibold text-gray-900">{rig.cpu}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🎮</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">GPU</p>
                  <p className="text-lg font-semibold text-gray-900">{rig.gpu}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💾</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">RAM</p>
                  <p className="text-lg font-semibold text-gray-900">{rig.ram}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💿</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Storage</p>
                  <p className="text-lg font-semibold text-gray-900">{rig.storage}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">⚡</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">PSU</p>
                  <p className="text-lg font-semibold text-gray-900">{rig.psu}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🖥️</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Monitor</p>
                  <p className="text-lg font-semibold text-gray-900">{rig.monitor}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MyRig
