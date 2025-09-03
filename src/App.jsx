import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './layout/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import History from './pages/History.jsx'
import LiveMonitor from './pages/LiveMonitor.jsx'
import LogSession from './pages/LogSession.jsx'
import MyRig from './pages/MyRig.jsx'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/history" element={<History />} />
          <Route path="/live-monitor" element={<LiveMonitor />} />
          <Route path="/log-session" element={<LogSession />} />
          <Route path="/my-rig" element={<MyRig />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
