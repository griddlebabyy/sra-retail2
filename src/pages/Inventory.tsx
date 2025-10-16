import { useState, useEffect, useMemo } from 'react'
import { supabase } from '../lib/supabase'
import { Item, InventoryFilters, PaginationState } from '../types'
import ItemCard from '../components/ItemCard'
import Grid from '../components/Grid'
import Filters from '../components/Filters'
import EmptyState from '../components/EmptyState'
import './Inventory.css'

const ITEMS_PER_PAGE = 24

const Inventory = () => {
  const [items, setItems] = useState<Item[]>([])
  const [allItems, setAllItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState<PaginationState>({
    page: 0,
    hasMore: false,
    loading: false
  })
  const [filters, setFilters] = useState<InventoryFilters>({
    search: '',
    category: '',
    condition: '',
    sort: 'newest'
  })

  // Get unique categories and conditions for filters
  const categories = useMemo(() => {
    const cats = [...new Set(allItems.map(item => item.category).filter(Boolean))] as string[]
    return cats.sort()
  }, [allItems])

  const conditions = useMemo(() => {
    const conds = [...new Set(allItems.map(item => item.condition).filter(Boolean))] as string[]
    return conds.sort()
  }, [allItems])

  // Fetch all items on component mount
  useEffect(() => {
    const fetchAllItems = async () => {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('items')
          .select('*')
          .order('created_at', { ascending: false })

        if (error) {
          console.error('Error fetching items:', error)
          return
        }

        setAllItems(data || [])
        setItems((data || []).slice(0, ITEMS_PER_PAGE))
        setPagination({
          page: 0,
          hasMore: (data || []).length > ITEMS_PER_PAGE,
          loading: false
        })
      } catch (error) {
        console.error('Error fetching items:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAllItems()
  }, [])

  // Filter and sort items based on current filters
  const filteredItems = useMemo(() => {
    let filtered = [...allItems]

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchLower) ||
        item.manufacturer?.toLowerCase().includes(searchLower) ||
        item.model?.toLowerCase().includes(searchLower)
      )
    }

    // Category filter
    if (filters.category) {
      filtered = filtered.filter(item => item.category === filters.category)
    }

    // Condition filter
    if (filters.condition) {
      filtered = filtered.filter(item => item.condition === filters.condition)
    }

    // Sort
    switch (filters.sort) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'newest':
      default:
        filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        break
    }

    return filtered
  }, [allItems, filters])

  // Update displayed items when filters change
  useEffect(() => {
    const newItems = filteredItems.slice(0, ITEMS_PER_PAGE)
    setItems(newItems)
    setPagination({
      page: 0,
      hasMore: filteredItems.length > ITEMS_PER_PAGE,
      loading: false
    })
  }, [filteredItems])

  const loadMore = () => {
    if (pagination.loading || !pagination.hasMore) return

    setPagination(prev => ({ ...prev, loading: true }))

    const nextPage = pagination.page + 1
    const startIndex = nextPage * ITEMS_PER_PAGE
    const endIndex = startIndex + ITEMS_PER_PAGE
    const newItems = filteredItems.slice(0, endIndex)

    setItems(newItems)
    setPagination({
      page: nextPage,
      hasMore: endIndex < filteredItems.length,
      loading: false
    })
  }

  const handleFiltersChange = (newFilters: InventoryFilters) => {
    setFilters(newFilters)
  }

  if (loading) {
    return (
      <div className="inventory">
        <div className="container">
          <div className="loading-state">
            <p>Loading inventory...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="inventory">
      <div className="container">
        <div className="inventory-header">
          <h1>Inventory</h1>
          <p className="inventory-subtitle">
            {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''} available
          </p>
        </div>

        <Filters
          filters={filters}
          onFiltersChange={handleFiltersChange}
          categories={categories}
          conditions={conditions}
        />

        {items.length === 0 ? (
          <EmptyState
            title="No items found"
            message="Try adjusting your search criteria or filters to find what you're looking for."
            action={{
              label: 'Clear Filters',
              onClick: () => handleFiltersChange({
                search: '',
                category: '',
                condition: '',
                sort: 'newest'
              })
            }}
          />
        ) : (
          <>
            <Grid columns={3}>
              {items.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </Grid>

            {pagination.hasMore && (
              <div className="load-more">
                <button
                  className="btn btn--secondary"
                  onClick={loadMore}
                  disabled={pagination.loading}
                >
                  {pagination.loading ? 'Loading...' : 'Load More'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Inventory

