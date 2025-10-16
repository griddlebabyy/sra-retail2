import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Item, ItemImage } from '../types'
import ItemCard from '../components/ItemCard'
import './Inventory.css'

const Accessories = () => {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAccessoryItems = async () => {
      try {
        setLoading(true)
        setError(null)

        const { data, error } = await supabase
          .from('items')
          .select(`
            *,
            images:item_images(*)
          `)
          .ilike('category', '%accessor%')
          .order('created_at', { ascending: false })

        if (error) {
          console.error('Error fetching accessory items:', error)
          setError('Failed to load accessory items')
          return
        }

        setItems(data || [])
      } catch (err) {
        console.error('Error fetching accessory items:', err)
        setError('Failed to load accessory items')
      } finally {
        setLoading(false)
      }
    }

    fetchAccessoryItems()
  }, [])

  if (loading) {
    return (
      <div className="inventory">
        <div className="container">
          <div className="inventory-header">
            <h1 className="inventory-title">Accessories</h1>
            <p className="inventory-subtitle">Browse our selection of accessories</p>
          </div>
          <div className="loading-state">
            <p>Loading accessories...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="inventory">
        <div className="container">
          <div className="inventory-header">
            <h1 className="inventory-title">Accessories</h1>
            <p className="inventory-subtitle">Browse our selection of accessories</p>
          </div>
          <div className="error-state">
            <p>{error}</p>
            <Link to="/inventory" className="btn btn--primary">
              View All Inventory
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="inventory">
      <div className="container">
        <div className="inventory-header">
          <h1 className="inventory-title">Accessories</h1>
          <p className="inventory-subtitle">Browse our selection of accessories</p>
        </div>

        {items.length === 0 ? (
          <div className="empty-state">
            <h2>No Accessories in Stock</h2>
            <p>We currently don't have any accessory items available.</p>
            <p>Please check back later or browse our other inventory.</p>
            <div className="empty-state-actions">
              <Link to="/inventory" className="btn btn--primary">
                View All Inventory
              </Link>
              <Link to="/contact" className="btn btn--secondary">
                Contact Us
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="inventory-stats">
              <p>Showing {items.length} accessory item{items.length !== 1 ? 's' : ''}</p>
            </div>
            
            <div className="items-grid">
              {items.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Accessories
