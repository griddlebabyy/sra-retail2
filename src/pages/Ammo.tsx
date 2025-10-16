import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Item, ItemImage } from '../types'
import ItemCard from '../components/ItemCard'
import './Inventory.css'

const Ammo = () => {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAmmoItems = async () => {
      try {
        setLoading(true)
        setError(null)

        const { data, error } = await supabase
          .from('items')
          .select(`
            *,
            images:item_images(*)
          `)
          .ilike('category', '%ammo%')
          .order('created_at', { ascending: false })

        if (error) {
          console.error('Error fetching ammo items:', error)
          setError('Failed to load ammo items')
          return
        }

        setItems(data || [])
      } catch (err) {
        console.error('Error fetching ammo items:', err)
        setError('Failed to load ammo items')
      } finally {
        setLoading(false)
      }
    }

    fetchAmmoItems()
  }, [])

  if (loading) {
    return (
      <div className="inventory">
        <div className="container">
          <div className="inventory-header">
            <h1 className="inventory-title">Ammunition</h1>
            <p className="inventory-subtitle">Browse our selection of ammunition</p>
          </div>
          <div className="loading-state">
            <p>Loading ammunition...</p>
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
            <h1 className="inventory-title">Ammunition</h1>
            <p className="inventory-subtitle">Browse our selection of ammunition</p>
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
          <h1 className="inventory-title">Ammunition</h1>
          <p className="inventory-subtitle">Browse our selection of ammunition</p>
        </div>

        {items.length === 0 ? (
          <div className="empty-state">
            <h2>No Ammunition in Stock</h2>
            <p>We currently don't have any ammunition items available.</p>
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
              <p>Showing {items.length} ammunition item{items.length !== 1 ? 's' : ''}</p>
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

export default Ammo
