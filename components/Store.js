'use client';

import { useEffect, useState } from 'react';
import SearchBar from './SearchBar';
import ProductTable from './ProductTable';

// Fetches products from fakestoreapi.com and filters them by the search text.
export default function Store() {
  const [products, setProducts] = useState([]);
  const [filterText, setFilterText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Runs once when the component first loads
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Keep only products whose title contains the search string (case-insensitive)
  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="store">
      <SearchBar filterText={filterText} onFilterTextChange={setFilterText} />
      {loading && <p>Loading products...</p>}
      {error && <p>Could not load products: {error}</p>}
      {!loading && !error && <ProductTable products={filtered} />}
    </div>
  );
}
