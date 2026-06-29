import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ToonHubHero from './components/ToonHubHero'
import Collection from './pages/Collection'
import About from './pages/About'
import ProductDetail from './pages/ProductDetail'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<ToonHubHero />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/about" element={<About />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </Layout>
  )
}

export default App
