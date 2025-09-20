import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'

const Collections = ({ addToCart }) => {
  const [collections, setCollections] = useState([])
  const [activeCollection, setActiveCollection] = useState('all')

  useEffect(() => {
    // Simulate fetching collections
    const mockCollections = [
      {
        id: 'summer',
        name: 'Summer Collection',
        products: [
          {
            id: 101,
            name: "Beachy Waves Necklace",
            price: 35.99,
            image: "https://images.unsplash.com/photo-1596944940736-2ebf10d5ff5a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
            category: "necklaces"
          },
          {
            id: 102,
            name: "Seashell Earrings",
            price: 22.99,
            image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
            category: "earrings"
          },
          {
            id: 103,
            name: "Sunset Charm Bracelet",
            price: 28.99,
            image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
            category: "bracelets"
          }
        ]
      },
      {
        id: 'wedding',
        name: 'Bridal Collection',
        products: [
          {
            id: 201,
            name: "Pearl Bridal Set",
            price: 89.99,
            image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
            category: "sets"
          },
          {
            id: 202,
            name: "Crystal Tiara",
            price: 45.99,
            image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
            category: "hair-accessories"
          },
          {
            id: 203,
            name: "Bridal Earrings",
            price: 39.99,
            image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
            category: "earrings"
          }
        ]
      },
      {
        id: 'party',
        name: 'Party Collection',
        products: [
          {
            id: 301,
            name: "Statement Choker",
            price: 32.99,
            image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ad5e5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
            category: "necklaces"
          },
          {
            id: 302,
            name: "Dangler Earrings",
            price: 26.99,
            image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
            category: "earrings"
          },
          {
            id: 303,
            name: "Stackable Rings",
            price: 42.99,
            image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
            category: "rings"
          }
        ]
      }
    ]

    setCollections(mockCollections)
  }, [])

  const allProducts = collections.flatMap(collection => collection.products)
  const displayedProducts = activeCollection === 'all' 
    ? allProducts 
    : collections.find(c => c.id === activeCollection)?.products || []

  return (
    <div className="page">
      <div className="container">
        <div className="page-header fade-out">
          <h1 className="page-title">Our Collections</h1>
          <p className="page-subtitle">
            Discover our specially curated jewelry collections for different occasions and styles
          </p>
        </div>

        <div className="collections-nav fade-in">
          <button 
            className={`collection-btn ${activeCollection === 'all' ? 'active' : ''}`}
            onClick={() => setActiveCollection('all')}
          >
            All Collections
          </button>
          {collections.map(collection => (
            <button
              key={collection.id}
              className={`collection-btn ${activeCollection === collection.id ? 'active' : ''}`}
              onClick={() => setActiveCollection(collection.id)}
            >
              {collection.name}
            </button>
          ))}
        </div>

        {activeCollection !== 'all' && (
          <div className="collection-info fade-in">
            <h2>{collections.find(c => c.id === activeCollection)?.name}</h2>
            <p>Carefully selected pieces for your special moments</p>
          </div>
        )}

        <div className="products-grid">
          {displayedProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              addToCart={addToCart}
            />
          ))}
        </div>

        {displayedProducts.length === 0 && (
          <div className="no-products fade-in">
            <h3>No products found in this collection</h3>
            <p>Please select a different collection or check back later for new arrivals.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Collections