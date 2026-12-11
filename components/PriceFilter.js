import { useState } from 'react'

const PriceFilter = ({ onFilterChange }) => {
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const handleApplyFilter = () => {
    onFilterChange({
      min: minPrice ? parseInt(minPrice) : 0,
      max: maxPrice ? parseInt(maxPrice) : Infinity
    })
  }

  const handleClearFilter = () => {
    setMinPrice('')
    setMaxPrice('')
    onFilterChange({ min: 0, max: Infinity })
  }

  return (
    <div className="price-filter">
      <h3>Filter by Price</h3>
      <div className="filter-inputs">
        <div className="input-group">
          <label htmlFor="min-price">Min £</label>
          <input
            id="min-price"
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="0"
            min="0"
          />
        </div>
        <div className="input-group">
          <label htmlFor="max-price">Max £</label>
          <input
            id="max-price"
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Any"
            min="0"
          />
        </div>
      </div>
      <div className="filter-buttons">
        <button onClick={handleApplyFilter} className="apply-btn">
          Apply Filter
        </button>
        <button onClick={handleClearFilter} className="clear-btn">
          Clear
        </button>
      </div>
    </div>
  )
}

export default PriceFilter
