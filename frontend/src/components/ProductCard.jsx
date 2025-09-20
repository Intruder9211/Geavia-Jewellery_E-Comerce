import { useState } from 'react'

const ProductCard = ({ product, addToCart, animationDelay = 0 }) => {
  const [isLiked, setIsLiked] = useState(false)
  const [currentImage, setCurrentImage] = useState(product.image)

  const handleQuickView = () => {
    // This would open a modal in a real application
    console.log("Quick view for:", product.name)
  }

  const handleLike = (e) => {
    e.stopPropagation()
    setIsLiked(!isLiked)
  }

  return (
    <div 
      className="product-card zoom-in"
      style={{ animationDelay: `${animationDelay}s` }}
    >
      <div className="product-image">
        <img src={currentImage} alt={product.name} />
        
        <div className="product-overlay">
          <button className="quick-view-btn" onClick={handleQuickView}>
            <i className="fas fa-eye"></i>
          </button>
          <button className={`wishlist-btn ${isLiked ? 'active' : ''}`} onClick={handleLike}>
            <i className={`fas ${isLiked ? 'fa-heart' : 'fa-heart'}`}></i>
          </button>
          <button className="add-cart-btn" onClick={addToCart}>
            <i className="fas fa-shopping-cart"></i> Add to Cart
          </button>
        </div>
        
        {product.tags && product.tags.includes("new") && (
          <span className="product-badge new">New</span>
        )}
        {product.tags && product.tags.includes("bestseller") && (
          <span className="product-badge bestseller">Bestseller</span>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        
        <div className="product-rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <i 
                key={i} 
                className={`fas fa-star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
              ></i>
            ))}
          </div>
          <span className="rating-value">({product.reviews})</span>
        </div>
        
        <div className="product-price">${product.price.toFixed(2)}</div>
        
        <div className="color-options">
          {product.colors && product.colors.map((color, index) => (
            <span 
              key={index} 
              className="color-dot" 
              style={{ backgroundColor: color }}
              onMouseEnter={() => {
                // This would change the product image on hover in a real app
                // setCurrentImage(getImageForColor(color))
              }}
              onMouseLeave={() => setCurrentImage(product.image)}
            ></span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductCard