import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Item } from '../types'
import './Home.css'

const Home = () => {
  const [featuredItems, setFeaturedItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  const getImageUrl = (imageUrl?: string) => {
    if (!imageUrl) return null
    
    // If it's a full URL, use it directly
    if (imageUrl.startsWith('http')) {
      return imageUrl
    }
    
    // If it's a storage path, construct the Supabase URL
    return `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/items/${imageUrl}`
  }

  // Get the primary image or first available image
  const getDisplayImage = (item: Item) => {
    // First try primary_image_url
    if (item.primary_image_url) {
      return getImageUrl(item.primary_image_url)
    }
    
    // Then try the first image from the images array
    if (item.images && item.images.length > 0) {
      // Sort by is_primary first, then by sort_order
      const sortedImages = [...item.images].sort((a, b) => {
        if (a.is_primary && !b.is_primary) return -1
        if (!a.is_primary && b.is_primary) return 1
        return a.sort_order - b.sort_order
      })
      return getImageUrl(sortedImages[0].image_url)
    }
    
    return null
  }

  useEffect(() => {
    const fetchFeaturedItems = async () => {
      try {
        const { data, error } = await supabase
          .from('items')
          .select(`
            *,
            images:item_images(*)
          `)
          .order('created_at', { ascending: false })
          .limit(6)

        if (error) {
          console.error('Error fetching featured items:', error)
          return
        }

        setFeaturedItems(data || [])
      } catch (error) {
        console.error('Error fetching featured items:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedItems()
  }, [])

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <img 
              src="/logo.png" 
              alt="SRA Solutions LLC" 
              className="hero-logo"
            />
            <div className="hero-actions">
              <Link to="/inventory" className="btn btn--primary">
                Browse Inventory
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Items Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Items</h2>
            <p className="section-subtitle">Latest additions to our inventory</p>
          </div>
          
          {loading ? (
            <div className="loading-state">
              <p>Loading featured items...</p>
            </div>
          ) : featuredItems.length > 0 ? (
            <div className="featured-items-list">
              {featuredItems.map((item) => (
                <div key={item.id} className="featured-item-card">
                  <Link to={`/item/${item.slug}`} className="featured-item-link">
                    <div className="featured-item-image">
                      {getDisplayImage(item) ? (
                        <img 
                          src={getDisplayImage(item)!} 
                          alt={item.name}
                          loading="lazy"
                        />
                      ) : (
                        <div className="image-placeholder">
                          No Image
                        </div>
                      )}
                    </div>
                    <div className="featured-item-info">
                      <h3 className="featured-item-name">{item.name}</h3>
                      <div className="featured-item-price">
                        {formatPrice(item.price)}
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No featured items available at this time.</p>
              <Link to="/inventory" className="btn btn--primary">
                View All Inventory
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Home
