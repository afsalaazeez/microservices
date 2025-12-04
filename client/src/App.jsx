import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [token, setToken] = useState(null)
  const [username, setUsername] = useState('user1')
  const [password, setPassword] = useState('password')
  const [logs, setLogs] = useState([])

  const addLog = (msg) => setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev])

  const login = async () => {
    try {
      // Register first just in case
      try {
        await axios.post('/api/auth/register', { username, password })
      } catch (e) { /* ignore if exists */ }

      const res = await axios.post('/api/auth/login', { username, password })
      setToken(res.data.token)
      addLog(`Logged in as ${username}`)
    } catch (err) {
      addLog(`Login failed: ${err.message}`)
    }
  }

  const fetchProducts = async () => {
    try {
      const res = await axios.get('/api/products/products')
      setProducts(res.data)
      addLog(`Fetched ${res.data.length} products`)
    } catch (err) {
      addLog(`Fetch products failed: ${err.message}`)
    }
  }

  const buyProduct = async (productId) => {
    if (!token) {
      addLog('Please login first')
      return
    }
    try {
      const res = await axios.post('/api/orders/orders', {
        productId,
        quantity: 1,
        userId: username
      })
      addLog(`Order placed: ID ${res.data.id}`)
    } catch (err) {
      addLog(`Order failed: ${err.response?.data?.message || err.message}`)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <div className="container">
      <h1>Microservices Shop</h1>

      <div className="card">
        <h2>Auth</h2>
        {!token ? (
          <div>
            <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" />
            <input value={password} onChange={e => setPassword(e.target.value)} type="password" placeholder="Password" />
            <button onClick={login}>Login / Register</button>
          </div>
        ) : (
          <p>Logged in as <strong>{username}</strong></p>
        )}
      </div>

      <div className="card">
        <h2>Products</h2>
        <div className="grid">
          {products.map(p => (
            <div key={p.id} className="product-card">
              <h3>{p.name}</h3>
              <p>${p.price}</p>
              <button onClick={() => buyProduct(p.id)}>Buy</button>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>Logs</h2>
        <div className="logs">
          {logs.map((l, i) => <div key={i}>{l}</div>)}
        </div>
      </div>
    </div>
  )
}

export default App
