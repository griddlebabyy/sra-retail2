import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import './Header.css'

const Header = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const isActive = (path: string) => {
    return location.pathname === path
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
    setIsSearchOpen(false) // Close search when opening menu
  }

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen)
    setIsMobileMenuOpen(false) // Close menu when opening search
  }

  return (
    <>
      {/* Top Info Section - Hidden when scrolled or on mobile */}
      {!isScrolled && (
        <div className="top-info">
          <div className="container">
            <div className="top-info-content">
              <Link to="/contact" className="top-info-link">Contact</Link>
              <Link to="/news" className="top-info-link">News</Link>
              <Link to="/how-to-buy" className="top-info-link">How to Buy</Link>
              <Link to="/legal" className="top-info-link">Legal</Link>
              <a 
                href="https://srasolutionsusa.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="top-info-link"
              >
                Law Enforcement Page
              </a>
            </div>
          </div>
        </div>
      )}

      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="header-content">
            {/* Logo */}
            <Link to="/" className="logo">
              <img 
                src="/favicon-main.png" 
                alt="SRA Solutions" 
                className="logo-favicon"
              />
              <div className="logo-text">
                <span className="logo-main">SRA SOLUTIONS</span>
                <span className="logo-sub">LLC</span>
              </div>
            </Link>

            {/* Desktop Search Bar */}
            <form className="desktop-search-form" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search by manufacturer, model, or SKU"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="desktop-search-input"
              />
              <button type="submit" className="desktop-search-button">
                Search
              </button>
            </form>

            {/* Header Actions */}
            <div className="header-actions">
              {/* Mobile Search Icon Button */}
              <button 
                className="search-icon-button"
                onClick={toggleSearch}
                aria-label="Toggle search"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              {/* Mobile Menu Button */}
              <button 
                className="mobile-menu-button"
                onClick={toggleMobileMenu}
                aria-label="Toggle navigation menu"
              >
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
              </button>
            </div>
          </div>

          {/* Search Dropdown */}
          {isSearchOpen && (
            <div className="search-dropdown">
              <form className="search-form" onSubmit={handleSearch}>
                <input
                  type="text"
                  placeholder="Search by manufacturer, model, or SKU"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                  autoFocus
                />
                <button type="submit" className="search-button">
                  Search
                </button>
              </form>
            </div>
          )}

          {/* Navigation */}
          <nav className={`nav ${isMobileMenuOpen ? 'mobile-open' : ''}`} aria-label="Main">
            <ul className="nav-list">
              <li>
                <Link 
                  to="/inventory" 
                  className="nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Guns
                </Link>
              </li>
              <li>
                <Link 
                  to="/ammo" 
                  className="nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Ammo
                </Link>
              </li>
              <li>
                <Link 
                  to="/accessories" 
                  className="nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Accessories
                </Link>
              </li>
              <li>
                <Link 
                  to="/deals" 
                  className="nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Deals
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  )
}

export default Header
