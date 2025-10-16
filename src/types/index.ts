export interface ItemImage {
  id: string
  item_id: string
  image_url: string
  alt_text?: string | null
  sort_order: number
  is_primary: boolean
  created_at: string
}

export interface Item {
  id: string
  name: string
  slug: string
  price: number
  description?: string
  category?: string
  manufacturer?: string
  model?: string
  caliber?: string
  condition?: string
  sku?: string
  upc?: string
  action?: string
  capacity?: string
  msrp?: number
  tags: string[]
  primary_image_url?: string
  images?: ItemImage[]
  created_at: string
}

export interface InventoryFilters {
  search: string
  category: string
  condition: string
  sort: 'newest' | 'price-asc' | 'price-desc'
}

export interface PaginationState {
  page: number
  hasMore: boolean
  loading: boolean
}

