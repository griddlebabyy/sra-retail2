import { useState, useEffect } from 'react'
import { InventoryFilters } from '../types'
import './Filters.css'

interface FiltersProps {
  filters: InventoryFilters
  onFiltersChange: (filters: InventoryFilters) => void
  categories: string[]
  conditions: string[]
}

const Filters = ({ filters, onFiltersChange, categories, conditions }: FiltersProps) => {
  const [searchValue, setSearchValue] = useState(filters.search)

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      onFiltersChange({ ...filters, search: searchValue })
    }, 300)

    return () => clearTimeout(timer)
  }, [searchValue, filters, onFiltersChange])

  const handleCategoryChange = (category: string) => {
    onFiltersChange({ ...filters, category })
  }

  const handleConditionChange = (condition: string) => {
    onFiltersChange({ ...filters, condition })
  }

  const handleSortChange = (sort: InventoryFilters['sort']) => {
    onFiltersChange({ ...filters, sort })
  }

  const clearFilters = () => {
    setSearchValue('')
    onFiltersChange({
      search: '',
      category: '',
      condition: '',
      sort: 'newest'
    })
  }

  const hasActiveFilters = filters.search || filters.category || filters.condition || filters.sort !== 'newest'

  return (
    <div className="filters">
      <div className="filters-header">
        <h3>Filters</h3>
        {hasActiveFilters && (
          <button 
            className="btn btn--secondary btn--small"
            onClick={clearFilters}
          >
            Clear All
          </button>
        )}
      </div>

      <div className="filters-content">
        <div className="form-group">
          <label htmlFor="search" className="form-label">
            Search
          </label>
          <input
            id="search"
            type="text"
            className="form-input"
            placeholder="Search by name, manufacturer, or model..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category" className="form-label">
            Category
          </label>
          <select
            id="category"
            className="form-select"
            value={filters.category}
            onChange={(e) => handleCategoryChange(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="condition" className="form-label">
            Condition
          </label>
          <select
            id="condition"
            className="form-select"
            value={filters.condition}
            onChange={(e) => handleConditionChange(e.target.value)}
          >
            <option value="">All Conditions</option>
            {conditions.map((condition) => (
              <option key={condition} value={condition}>
                {condition}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="sort" className="form-label">
            Sort By
          </label>
          <select
            id="sort"
            className="form-select"
            value={filters.sort}
            onChange={(e) => handleSortChange(e.target.value as InventoryFilters['sort'])}
          >
            <option value="newest">Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default Filters

