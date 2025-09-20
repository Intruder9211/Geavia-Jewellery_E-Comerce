const Categories = () => {
  const categories = [
    {
      id: 1,
      name: "Necklaces",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ad5e5?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80",
      count: "24 products"
    },
    {
      id: 2,
      name: "Earrings",
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80",
      count: "32 products"
    },
    {
      id: 3,
      name: "Bracelets",
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80",
      count: "18 products"
    },
    {
      id: 4,
      name: "Rings",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&h=400&q=80",
      count: "27 products"
    }
  ]

  return (
    <section className="categories-section">
      <div className="container">
        <h2 className="section-title">Shop By Category</h2>
        <p className="section-subtitle">
          Browse our collections by category to find the perfect piece for any occasion
        </p>
        
        <div className="categories-grid">
          {categories.map(category => (
            <div key={category.id} className="category-card">
              <div className="category-image">
                <img src={category.image} alt={category.name} />
              </div>
              <div className="category-info">
                <h3 className="category-name">{category.name}</h3>
                <p>{category.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories