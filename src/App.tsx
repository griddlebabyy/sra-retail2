import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Inventory from './pages/Inventory'
import Ammo from './pages/Ammo'
import Accessories from './pages/Accessories'
import Search from './pages/Search'
import ItemDetail from './pages/ItemDetail'
import HowToBuy from './pages/HowToBuy'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import './styles/globals.css'
import './styles/typography.css'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <Header />
        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/ammo" element={<Ammo />} />
            <Route path="/accessories" element={<Accessories />} />
            <Route path="/search" element={<Search />} />
            <Route path="/item/:slug" element={<ItemDetail />} />
            <Route path="/how-to-buy" element={<HowToBuy />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/legal" element={<Legal />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

