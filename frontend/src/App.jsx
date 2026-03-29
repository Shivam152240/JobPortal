
import Login from './assets/pages/Login'
import Register from './assets/pages/Register'
import Home from './assets/pages/Home'
import Jobs from './assets/pages/Jobs'
import Dashboard from './assets/pages/Dashboard'
import RecruiterDashboard from './assets/pages/RecruiterDashboard'
import Profile from './assets/pages/profile'
import Navbar from './assets/components/Navbar'
import Footer from './assets/components/Footer'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

function App() {
 

  return (
    <>
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/recruiter-dashboard" element={<RecruiterDashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <Footer />
    </Router>
    
      
    </>
  )
}

export default App
