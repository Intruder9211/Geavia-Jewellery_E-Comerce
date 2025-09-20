import ProductCard from './ProductCard'

const ProductGrid = ({ addToCart }) => {
  const products = [
    {
      id: 1,
      name: "Pearl Elegance Necklace",
      price: 29.99,
      image: "https://images.unsplash.com/photo-1596944940736-2ebf10d5ff5a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
      category: "Necklaces"
    },
    {
      id: 2,
      name: "Gold Plated Hoop Earrings",
      price: 19.99,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
      category: "Earrings"
    },
    {
      id: 3,
      name: "Crystal Studded Bracelet",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
      category: "Bracelets"
    },
    {
      id: 4,
      name: "Silver Plated Ring Set",
      price: 34.99,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
      category: "Rings"
    },
    {
      id: 5,
      name: "Statement Drop Earrings",
      price: 22.99,
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
      category: "Earrings"
    },
    {
      id: 6,
      name: "Layered Chain Necklace",
      price: 39.99,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ad5e5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
      category: "Necklaces"
    },
    {
      id: 7,
      name: "Boho Chic Anklet",
      price: 16.99,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
      category: "Anklets"
    },
    {
      id: 8,
      name: "Crystal Hair Accessory",
      price: 18.99,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=600&q=80",
      category: "Hair Accessories"
    }
  ]

  return (
    <section className="products-section">
      <div className="container">
        <h2 className="section-title">Featured Products</h2>
        <p className="section-subtitle">
          Discover our most popular jewelry pieces that combine elegance with affordability
        </p>
        
        <div className="products-grid">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              addToCart={addToCart}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductGrid