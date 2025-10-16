import { Link } from 'react-router-dom'
import { Item } from '../types'
import './ItemCard.css'

interface ItemCardProps {
  item: Item
}

const ItemCard = ({ item }: ItemCardProps) => {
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
    // This assumes the image is in the 'items' bucket
    return `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/items/${imageUrl}`
  }

  // Get the primary image or first available image
  const getDisplayImage = () => {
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

  const imageUrl = getDisplayImage()

  return (
    <Link to={`/item/${item.slug}`} className="item-card">
      <div className="item-image">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={item.name}
            loading="lazy"
          />
        ) : (
          <div className="image-placeholder">
            No Image
          </div>
        )}
      </div>
      
      <div className="item-content">
        <h3 className="product-name">{item.name}</h3>
        
        {(item.manufacturer || item.model) && (
          <p className="product-details">
            {[item.manufacturer, item.model].filter(Boolean).join(' ')}
          </p>
        )}
        
        <div className="item-price">
          <span className="price">{formatPrice(item.price)}</span>
          {item.msrp && item.msrp > item.price && (
            <span className="msrp">
              MSRP: {formatPrice(item.msrp)}
            </span>
          )}
        </div>
        
        {item.tags && item.tags.length > 0 && (
          <div className="item-tags">
            {item.tags.map((tag, index) => (
              <span key={index} className="tag smallcaps">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}

export default ItemCard

