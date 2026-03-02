import { useEffect, useState } from 'react'
import axios from 'axios'
import './Home.css'
import { useNavigate } from "react-router-dom"

const Home = ({ cart, addToCart }) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await axios.get('https://dummyjson.com/products')
      setProducts(response.data.products)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div className="home">
      <div className="header">
        <h1>Products</h1>
        <div className="cart-badge" onClick={() => navigate("/cart")}>
          🛒 Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
        </div>
      </div>
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.thumbnail} alt={product.title} />
            <div className="product-info">
              <h3>{product.title}</h3>
              <p className="description">{product.description}</p>
              <div className="product-details">
                <span className="price">${product.price}</span>
                <span className="rating">⭐ {product.rating}</span>
              </div>
              <div className="product-meta">
                <span className="category">{product.category}</span>
                <span className="stock">{product.stock} in stock</span>
              </div>
              {product.discountPercentage > 0 && (
                <span className="discount">{product.discountPercentage}% OFF</span>
              )}
              <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
