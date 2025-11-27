import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

// ES Module dirname fix
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

// -------------------------
// Home Route (HTML)
// -------------------------
app.get('/', (req, res) => {
  res.type('html').send(`
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8"/>
        <title>Express on Vercel</title>
        <link rel="stylesheet" href="/style.css" />
      </head>
      <body>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/api-data">API Data</a>
          <a href="/products">Products</a>
          <a href="/healthz">Health</a>
        </nav>
        <h1>Welcome to Express on Vercel 🚀</h1>
        <p>This is a minimal example without a database or forms.</p>
        <img src="/logo.png" alt="Logo" width="120" />
      </body>
    </html>
  `)
})


// -------------------------
// About Page (HTML file)
// -------------------------
app.get('/about', function (req, res) {
  res.sendFile(path.join(__dirname, '..', 'components', 'about.htm'))
})


// -------------------------
// Example Sample API
// -------------------------
app.get('/api-data', (req, res) => {
  res.json({
    message: 'Here is some sample API data',
    items: ['apple', 'banana', 'cherry'],
  })
})


// -------------------------
// E-Commerce Product List API
// -------------------------
app.get('/products', (req, res) => {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1999,
      category: "Electronics",
      image: "/products/headphones.jpg",
      inStock: true,
    },
    {
      id: 2,
      name: "Sports Shoes",
      price: 2499,
      category: "Footwear",
      image: "/products/shoes.jpg",
      inStock: false,
    },
    {
      id: 3,
      name: "Smart Watch",
      price: 3299,
      category: "Wearables",
      image: "/products/watch.jpg",
      inStock: true,
    },
    {
      id: 4,
      name: "Cotton T-Shirt",
      price: 499,
      category: "Fashion",
      image: "/products/tshirt.jpg",
      inStock: true,
    }
  ]

  res.json({
    status: "success",
    total: products.length,
    products
  })
})


// -------------------------
// Health Check
// -------------------------
app.get('/healthz', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString()
  })
})


export default app
