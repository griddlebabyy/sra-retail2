import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { Item } from '../types'
import ItemCard from '../components/ItemCard'
import './Search.css'

const Search = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [results, setResults] = useState<Item[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (query) {
      searchItems(query)
    }
  }, [query])

  const searchItems = async (searchQuery: string) => {
    if (!searchQuery.trim()) return

    setLoading(true)
    setError(null)

    try {
      // Search in name, manufacturer, model, and SKU
      const { data, error } = await supabase
        .from('items')
        .select(`
          *,
          images:item_images(*)
        `)
        .or(`name.ilike.%${searchQuery}%,manufacturer.ilike.%${searchQuery}%,model.ilike.%${searchQuery}%,sku.ilike.%${searchQuery}%`)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Search error:', error)
        setError('Failed to search items')
        return
      }

      setResults(data || [])
    } catch (error) {
      console.error('Search error:', error)
      setError('Failed to search items')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="search-page">
      <div className="container">
        <div className="search-header">
          <h1 className="search-title">
            {query ? `Search Results for "${query}"` : 'Search'}
          </h1>
          {query && (
            <p className="search-results-count">
              {loading ? 'Searching...' : `${results.length} result${results.length !== 1 ? 's' : ''} found`}
            </p>
          )}
        </div>

        {loading && (
          <div className="loading-state">
            <p>Searching inventory...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <p>{error}</p>
            <button onClick={() => searchItems(query)} className="btn btn--primary">
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && query && results.length === 0 && (
          <div className="no-results">
            <h2>No results found</h2>
            <p>Try searching for a different term or check your spelling.</p>
            <Link to="/inventory" className="btn btn--primary">
              Browse All Inventory
            </Link>
          </div>
        )}

        {!loading && !error && results.length > 0 && (
          <div className="search-results">
            <div className="results-grid">
              {results.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}

        {!query && (
          <div className="search-prompt">
            <h2>Search Our Inventory</h2>
            <p>Enter a manufacturer, model, or SKU to find what you're looking for.</p>
            <p>Examples: "Glock", "AR-15", "GLK-G19-G5"</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Search
