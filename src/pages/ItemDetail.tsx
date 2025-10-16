import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Item, ItemImage } from '../types'
import './ItemDetail.css'

const ItemDetail = () => {
  const { slug } = useParams<{ slug: string }>()
  const [item, setItem] = useState<Item | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  useEffect(() => {
    const fetchItem = async () => {
      if (!slug) return

      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('items')
          .select(`
            *,
            images:item_images(*)
          `)
          .eq('slug', slug)
          .single()

        if (error) {
          console.error('Error fetching item:', error)
          setError('Item not found')
          return
        }

        setItem(data)
      } catch (error) {
        console.error('Error fetching item:', error)
        setError('Failed to load item')
      } finally {
        setLoading(false)
      }
    }

    fetchItem()
  }, [slug])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  const getImageUrl = (imageUrl?: string | null): string | undefined => {
    if (!imageUrl) return undefined
    
    if (imageUrl.startsWith('http')) {
      return imageUrl
    }
    
    return `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/items/${imageUrl}`
  }

  const getAltText = (altText: string | null | undefined, fallback: string | null | undefined): string => {
    return altText || fallback || ''
  }

  // Get all images for the item, sorted by primary status and sort order
  const getAllImages = (): ItemImage[] => {
    const images: ItemImage[] = []
    
    // Add primary image if it exists
    if (item?.primary_image_url) {
      images.push({
        id: 'primary',
        item_id: item.id,
        image_url: item.primary_image_url,
        alt_text: `${item.name} - Primary Image`,
        sort_order: -1,
        is_primary: true,
        created_at: item.created_at
      })
    }
    
    // Add images from the images array
    if (item?.images) {
      images.push(...item.images)
    }
    
    // Sort by is_primary first, then by sort_order
    return images.sort((a, b) => {
      if (a.is_primary && !b.is_primary) return -1
      if (!a.is_primary && b.is_primary) return 1
      return a.sort_order - b.sort_order
    })
  }

  const allImages = getAllImages()

  const getEmailSubject = (itemName: string) => {
    return `Item Inquiry: ${itemName}`
  }

  if (loading) {
    return (
      <div className="item-detail">
        <div className="container">
          <div className="loading-state">
            <p>Loading item details...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error || !item) {
    return (
      <div className="item-detail">
        <div className="container">
          <div className="error-state">
            <h2>Item Not Found</h2>
            <p>The item you're looking for doesn't exist or has been removed.</p>
            <Link to="/inventory" className="btn btn--primary">
              Back to Inventory
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="item-detail">
      <div className="container">
        <div className="item-detail-content">
          <div className="item-image-section">
            {allImages.length > 0 ? (
              <div className="image-gallery">
                <div className="main-image">
                  <img 
                    src={getImageUrl(allImages[selectedImageIndex].image_url)} 
                    alt={getAltText(allImages[selectedImageIndex].alt_text, item.name)}
                    className="item-image"
                  />
                </div>
                
                {allImages.length > 1 && (
                  <div className="image-thumbnails">
                    {allImages.map((image, index) => (
                      <button
                        key={image.id}
                        className={`thumbnail ${index === selectedImageIndex ? 'active' : ''}`}
                        onClick={() => setSelectedImageIndex(index)}
                      >
                        <img 
                          src={getImageUrl(image.image_url)} 
                          alt={getAltText(image.alt_text, item.name)}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="image-placeholder">
                No Image Available
              </div>
            )}
          </div>

          <div className="item-info-section">
            <div className="breadcrumb">
              <Link to="/inventory">← Back to Inventory</Link>
            </div>

            <h1 className="item-title">{item.name}</h1>

            {(item.manufacturer || item.model) && (
              <p className="item-manufacturer">
                {[item.manufacturer, item.model].filter(Boolean).join(' ')}
              </p>
            )}

            <div className="item-price-section">
              <div className="price">{formatPrice(item.price)}</div>
              {item.msrp && item.msrp > item.price && (
                <div className="msrp">
                  MSRP: {formatPrice(item.msrp)}
                </div>
              )}
            </div>

            <div className="item-details-grid">
              {item.category && (
                <div className="detail-row">
                  <span className="detail-label">Category:</span>
                  <span className="detail-value">{item.category}</span>
                </div>
              )}
              
              {item.condition && (
                <div className="detail-row">
                  <span className="detail-label">Condition:</span>
                  <span className="detail-value">{item.condition}</span>
                </div>
              )}
              
              {item.caliber && (
                <div className="detail-row">
                  <span className="detail-label">Caliber:</span>
                  <span className="detail-value">{item.caliber}</span>
                </div>
              )}
              
              {item.action && (
                <div className="detail-row">
                  <span className="detail-label">Action:</span>
                  <span className="detail-value">{item.action}</span>
                </div>
              )}
              
              {item.capacity && (
                <div className="detail-row">
                  <span className="detail-label">Capacity:</span>
                  <span className="detail-value">{item.capacity}</span>
                </div>
              )}
              
              {item.sku && (
                <div className="detail-row">
                  <span className="detail-label">SKU:</span>
                  <span className="detail-value">{item.sku}</span>
                </div>
              )}
              
              {item.upc && (
                <div className="detail-row">
                  <span className="detail-label">UPC:</span>
                  <span className="detail-value">{item.upc}</span>
                </div>
              )}
            </div>

            {item.tags && item.tags.length > 0 && (
              <div className="item-tags">
                <span className="tags-label">Tags:</span>
                <div className="tags-list">
                  {item.tags.map((tag, index) => (
                    <span key={index} className="tag smallcaps">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {item.description && (
              <div className="item-description">
                <h3>Description</h3>
                <p className="description">{item.description}</p>
              </div>
            )}

            <div className="item-actions">
              <a 
                href="tel:+1-205-753-0955" 
                className="btn btn--primary"
              >
                Call (205) 753-0955
              </a>
              <a 
                href={`mailto:nathanael.carpenter@srasolutionsusa.com?subject=${encodeURIComponent(getEmailSubject(item.name))}`}
                className="btn btn--secondary"
              >
                Email Inquiry
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ItemDetail
