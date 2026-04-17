import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Auth from './pages/Auth';
import ProductCard from './components/ProductCard';
import VendorDashboard from './pages/VendorDashboard';
import AdminPanel from './pages/AdminPanel';
import Cart from './pages/Cart';
import HeroSlider from './components/HeroSlider'; // Slider Import
import ProductDetail from './pages/ProductDetail';

// --- Home Page Component ---
const Home = ({ onAdd }) => {
  const products = [
    { id: 1, name: "Smart Watch", price: 3500, category: "Electronics", vendor: "Tariq Tech", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { id: 2, name: "Nike Shoes", price: 8000, category: "Fashion", vendor: "Style Hub", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { id: 3, name: "Laptop Bag", price: 2500, category: "Travel", vendor: "Bag Store", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
    { id: 4, name: "Coffee Mug", price: 800, category: "Home", vendor: "Kitchen Items", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* 1. Top par Slider */}
      <HeroSlider />

      <div className="flex flex-col md:flex-row gap-8">
        {/* 2. Left Side Sidebar (Filters) */}
        <aside className="w-full md:w-64">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
            <h3 className="font-bold text-lg mb-4 text-gray-800 border-b pb-2">Categories</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="hover:text-blue-600 cursor-pointer flex justify-between items-center text-sm">
                Electronics <span className="bg-gray-100 px-2 py-1 rounded text-xs">12</span>
              </li>
              <li className="hover:text-blue-600 cursor-pointer flex justify-between items-center text-sm">
                Fashion <span className="bg-gray-100 px-2 py-1 rounded text-xs">45</span>
              </li>
              <li className="hover:text-blue-600 cursor-pointer flex justify-between items-center text-sm">
                Travel Gear <span className="bg-gray-100 px-2 py-1 rounded text-xs">08</span>
              </li>
            </ul>
          </div>
        </aside>

        {/* 3. Right Side Products Grid */}
        <div className="flex-1">
          <header className="mb-8">
            <h2 className="text-3xl font-black text-gray-800 tracking-tight">New Arrivals</h2>
            <p className="text-gray-500 text-sm">Handpicked products for you</p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((item) => (
              <ProductCard key={item.id} product={item} onAdd={onAdd} />
              
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---
function App() {
  const [cartCount, setCartCount] = useState(0);
  

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar cartCount={cartCount} />
        <Routes>
          <Route path="/" element={<Home onAdd={addToCart} />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/vendor-dashboard" element={<VendorDashboard />} />
          <Route path="/admin-panel" element={<AdminPanel />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetail onAdd={addToCart} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;