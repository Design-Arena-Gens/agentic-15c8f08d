'use client'

import { useState } from 'react'

export default function Home() {
  const [cart, setCart] = useState(0)

  const categories = [
    { name: 'Men', image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600&h=800&fit=crop', count: '150+ items' },
    { name: 'Women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=800&fit=crop', count: '200+ items' },
    { name: 'Kids', image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&h=800&fit=crop', count: '100+ items' },
    { name: 'Accessories', image: 'https://images.unsplash.com/photo-1523779105320-d1cd346ff52b?w=600&h=800&fit=crop', count: '80+ items' },
  ]

  const products = [
    {
      id: 1,
      name: 'Classic White Shirt',
      price: 49.99,
      originalPrice: 79.99,
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop',
      badge: 'SALE',
      colors: ['#ffffff', '#000000', '#4169e1']
    },
    {
      id: 2,
      name: 'Denim Jacket',
      price: 89.99,
      originalPrice: 129.99,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop',
      badge: 'HOT',
      colors: ['#4169e1', '#000080', '#87ceeb']
    },
    {
      id: 3,
      name: 'Summer Dress',
      price: 69.99,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop',
      badge: 'NEW',
      colors: ['#ff69b4', '#ffffff', '#000000']
    },
    {
      id: 4,
      name: 'Leather Boots',
      price: 129.99,
      originalPrice: 179.99,
      image: 'https://images.unsplash.com/photo-1542834369-f10ebf06d3e0?w=400&h=500&fit=crop',
      badge: 'SALE',
      colors: ['#8b4513', '#000000']
    },
    {
      id: 5,
      name: 'Wool Sweater',
      price: 79.99,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop',
      badge: null,
      colors: ['#808080', '#000000', '#f5f5dc']
    },
    {
      id: 6,
      name: 'Casual Sneakers',
      price: 99.99,
      originalPrice: 139.99,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop',
      badge: 'SALE',
      colors: ['#ffffff', '#000000', '#ff0000']
    },
    {
      id: 7,
      name: 'Silk Scarf',
      price: 39.99,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=500&fit=crop',
      badge: 'NEW',
      colors: ['#ff1493', '#4169e1', '#ffd700']
    },
    {
      id: 8,
      name: 'Slim Fit Jeans',
      price: 59.99,
      originalPrice: 89.99,
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop',
      badge: 'HOT',
      colors: ['#000080', '#4169e1', '#000000']
    },
  ]

  const addToCart = (productName: string) => {
    setCart(cart + 1)
    alert(`${productName} added to cart!`)
  }

  return (
    <>
      <header className="header">
        <nav className="nav">
          <a href="/" className="logo">URBAN STYLE</a>
          <ul className="nav-links">
            <li><a href="#new">New Arrivals</a></li>
            <li><a href="#men">Men</a></li>
            <li><a href="#women">Women</a></li>
            <li><a href="#kids">Kids</a></li>
            <li><a href="#sale">Sale</a></li>
          </ul>
          <div className="nav-icons">
            <button className="icon-btn" aria-label="Search">🔍</button>
            <button className="icon-btn" aria-label="Cart">
              🛒 {cart > 0 && <span>({cart})</span>}
            </button>
            <button className="icon-btn" aria-label="Account">👤</button>
          </div>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1>Summer Collection 2025</h1>
          <p>Discover the latest trends in fashion</p>
          <button className="cta-btn">Shop Now</button>
        </div>
      </section>

      <section className="categories">
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-grid">
          {categories.map((category, index) => (
            <div key={index} className="category-card">
              <img src={category.image} alt={category.name} />
              <div className="category-overlay">
                <h3>{category.name}</h3>
                <p>{category.count}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="products">
        <h2 className="section-title">Featured Products</h2>
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card" onClick={() => addToCart(product.name)}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                {product.badge && <span className="product-badge">{product.badge}</span>}
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="product-price">
                  <span className="current-price">${product.price}</span>
                  {product.originalPrice && (
                    <span className="original-price">${product.originalPrice}</span>
                  )}
                </div>
                <div className="product-colors">
                  {product.colors.map((color, i) => (
                    <span
                      key={i}
                      className="color-dot"
                      style={{ backgroundColor: color }}
                    ></span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About Us</h4>
            <ul>
              <li><a href="#about">Our Story</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#sustainability">Sustainability</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Customer Service</h4>
            <ul>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#shipping">Shipping Info</a></li>
              <li><a href="#returns">Returns</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <ul>
              <li><a href="#instagram">Instagram</a></li>
              <li><a href="#facebook">Facebook</a></li>
              <li><a href="#twitter">Twitter</a></li>
              <li><a href="#pinterest">Pinterest</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Newsletter</h4>
            <p style={{ color: '#999', marginBottom: '1rem' }}>
              Subscribe to get special offers and updates
            </p>
            <input
              type="email"
              placeholder="Your email"
              style={{
                width: '100%',
                padding: '0.8rem',
                borderRadius: '4px',
                border: '1px solid #333',
                background: '#111',
                color: 'white'
              }}
            />
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Urban Style. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
