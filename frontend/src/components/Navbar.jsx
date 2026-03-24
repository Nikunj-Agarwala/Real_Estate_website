import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FaHome, FaMapMarkerAlt, FaHeart, FaUser, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa'
import './Navbar.css'

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
    setIsProfileOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <FaHome className="brand-icon" />
          <span>EstateHub</span>
        </Link>

        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/properties" className="nav-link">Properties</Link>
          <Link to="/map-explorer" className="nav-link">
            <FaMapMarkerAlt /> Map Explorer
          </Link>
          
          {user ? (
            <>
              <Link to="/wishlist" className="nav-link">
                <FaHeart /> Wishlist
              </Link>
              <div className="profile-dropdown">
                <button 
                  className="profile-btn"
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                >
                  <FaUser /> {user.name?.split(' ')[0]}
                </button>
                {isProfileOpen && (
                  <div className="dropdown-menu">
                    <Link to="/dashboard" onClick={() => setIsProfileOpen(false)}>
                      Dashboard
                    </Link>
                    <Link to="/add-property" onClick={() => setIsProfileOpen(false)}>
                      Add Property
                    </Link>
                    <button onClick={handleLogout}>
                      <FaSignOutAlt /> Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
