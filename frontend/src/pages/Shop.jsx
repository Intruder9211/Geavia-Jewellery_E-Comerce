import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const Shop = ({ addToCart }) => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('default')
  const [priceRange, setPriceRange] = useState([0, 100])
  const [showFilters, setShowFilters] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching products with a delay
    setIsLoading(true)
    const timer = setTimeout(() => {
      const mockProducts = [
        {
          id: 1,
          name: "Pearl Elegance Necklace",
          price: 29.99,
          image: "https://images.unsplash.com/photo-1596944940736-2ebf10d5ff5a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
          category: "necklaces",
          rating: 4.8,
          reviews: 124,
          tags: ["new", "bestseller"],
          colors: ["gold", "silver"]
        },
        {
          id: 2,
          name: "Gold Plated Hoop Earrings",
          price: 19.99,
          image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
          category: "earrings",
          rating: 4.5,
          reviews: 89,
          tags: ["popular"],
          colors: ["gold", "rosegold"]
        },
        {
          id: 3,
          name: "Crystal Studded Bracelet",
          price: 24.99,
          image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
          category: "bracelets",
          rating: 4.7,
          reviews: 67,
          tags: ["new"],
          colors: ["silver", "gold"]
        },
        {
          id: 4,
          name: "Silver Plated Ring Set",
          price: 34.99,
          image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
          category: "rings",
          rating: 4.9,
          reviews: 156,
          tags: ["bestseller", "set"],
          colors: ["silver", "black"]
        },
        {
          id: 5,
          name: "Statement Drop Earrings",
          price: 22.99,
          image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
          category: "earrings",
          rating: 4.6,
          reviews: 92,
          tags: ["trending"],
          colors: ["gold", "silver", "multi"]
        },
        {
          id: 6,
          name: "Layered Chain Necklace",
          price: 39.99,
          image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ad5e5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
          category: "necklaces",
          rating: 4.7,
          reviews: 78,
          tags: ["bestseller"],
          colors: ["gold", "silver"]
        },
        {
          id: 7,
          name: "Boho Chic Anklet",
          price: 16.99,
          image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
          category: "anklets",
          rating: 4.4,
          reviews: 45,
          tags: ["summer"],
          colors: ["silver", "gold"]
        },
        {
          id: 8,
          name: "Crystal Hair Accessory",
          price: 18.99,
          image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
          category: "hair-accessories",
          rating: 4.3,
          reviews: 37,
          tags: ["new", "bridal"],
          colors: ["silver", "clear"]
        },
        {
          id: 9,
          name: "Minimalist Gold Ring",
          price: 21.99,
          image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
          category: "rings",
          rating: 4.5,
          reviews: 63,
          tags: ["minimalist", "daily"],
          colors: ["gold", "rosegold"]
        },
        {
          id: 10,
          name: "Geometric Statement Necklace",
          price: 45.99,
          image: "https://images.unsplash.com/photo-1596944940736-2ebf10d5ff5a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
          category: "necklaces",
          rating: 4.8,
          reviews: 112,
          tags: ["statement", "trending"],
          colors: ["gold", "silver", "black"]
        },
        {
          id: 11,
          name: "Pearl Drop Earrings",
          price: 27.99,
          image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
          category: "earrings",
          rating: 4.7,
          reviews: 84,
          tags: ["elegant", "classic"],
          colors: ["white", "silver"]
        },
        {
          id: 12,
          name: "Charm Bracelet",
          price: 32.99,
          image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
          category: "bracelets",
          rating: 4.6,
          reviews: 71,
          tags: ["charm", "personalized"],
          colors: ["silver", "gold"]
        }
      ]

      setProducts(mockProducts)
      setFilteredProducts(mockProducts)
      setIsLoading(false)
    }, 1500) // Simulate loading delay

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    let filtered = products
    
    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }
    
    // Filter by price range
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    )
    
    // Sort products
    if (sortBy === 'price-low') {
      filtered = [...filtered].sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      filtered = [...filtered].sort((a, b) => b.price - a.price)
    } else if (sortBy === 'name') {
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === 'rating') {
      filtered = [...filtered].sort((a, b) => b.rating - a.rating)
    }
    
    setFilteredProducts(filtered)
  }, [selectedCategory, sortBy, priceRange, products])

  const categories = [
    { id: 'all', name: 'All Products', icon: 'fas fa-gem' },
    { id: 'necklaces', name: 'Necklaces', icon: 'fas fa-link' },
    { id: 'earrings', name: 'Earrings', icon: 'fas fa-circle' },
    { id: 'bracelets', name: 'Bracelets', icon: 'fas fa-bracelet' },
    { id: 'rings', name: 'Rings', icon: 'fas fa-ring' },
    { id: 'anklets', name: 'Anklets', icon: 'fas fa-plus' },
    { id: 'hair-accessories', name: 'Hair Accessories', icon: 'fas fa-star' }
  ]

  const handleAddToCart = (product) => {
    addToCart()
    toast.success(`${product.name} added to cart!`, {
      position: "bottom-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    })
  }

  return (
    <div className="shop-page">
      <ToastContainer />
      
      {/* Shop Hero */}
      <section className="shop-hero">
        <div className="container">
          <div className="shop-hero-content fade-out">
            <h1>Discover Our Collection</h1>
            <p>Find the perfect piece to express your unique style</p>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Shop Header */}
        <div className="shop-header fade-in">
          <h2>Our Products</h2>
          <p>Browse our complete collection of handcrafted jewelry</p>
          
          <div className="shop-controls">
            <button 
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <i className="fas fa-filter"></i>
              Filters
            </button>
            
            <div className="sort-container">
              <label htmlFor="sort">Sort by:</label>
              <select 
                id="sort"
                className="sort-select" 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name A-Z</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Shop Content */}
        <div className="shop-content">
          {/* Filters Sidebar */}
          <aside className={`filters-sidebar ${showFilters ? 'active' : ''}`}>
            <div className="filters-header">
              <h3>Filters</h3>
              <button 
                className="close-filters"
                onClick={() => setShowFilters(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="filter-group">
              <h4>Categories</h4>
              <div className="category-filters">
                {categories.map(category => (
                  <button
                    key={category.id}
                    className={`category-filter ${selectedCategory === category.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <i className={category.icon}></i>
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="filter-group">
              <h4>Price Range</h4>
              <div className="price-filter">
                <div className="price-values">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={priceRange[1]} 
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="price-slider"
                />
              </div>
            </div>
            
            <div className="filter-group">
              <h4>Tags</h4>
              <div className="tag-filters">
                <button className="tag-filter">New Arrivals</button>
                <button className="tag-filter">Bestsellers</button>
                <button className="tag-filter">Sale</button>
                <button className="tag-filter">Eco-Friendly</button>
              </div>
            </div>
            
            <button 
              className="apply-filters"
              onClick={() => setShowFilters(false)}
            >
              Apply Filters
            </button>
          </aside>

          {/* Products Grid */}
          <main className="products-main">
            {isLoading ? (
              <div className="loading-products">
                <div className="loading-spinner"></div>
                <p>Loading beautiful jewelry...</p>
              </div>
            ) : (
              <>
                <div className="products-grid">
                  {filteredProducts.map((product, index) => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      addToCart={() => handleAddToCart(product)}
                      animationDelay={index * 0.1}
                    />
                  ))}
                </div>

                {filteredProducts.length === 0 && (
                  <div className="no-products fade-in">
                    <i className="fas fa-search"></i>
                    <h3>No products found</h3>
                    <p>Try adjusting your filters or search terms</p>
                    <button 
                      className="btn"
                      onClick={() => {
                        setSelectedCategory('all')
                        setPriceRange([0, 100])
                        setSortBy('default')
                      }}
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default Shop