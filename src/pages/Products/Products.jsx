import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaFilter, FaSearch, FaHeart, FaShoppingCart } from 'react-icons/fa';
import './Products.css';

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const products = [
    { id: 1, name: 'Premium Watch', price: 299, category: 'accessories', image: '⌚', rating: 5, description: 'Luxury timepiece with premium materials' },
    { id: 2, name: 'Luxury Bag', price: 199, category: 'bags', image: '👜', rating: 5, description: 'Designer handbag for elegant occasions' },
    { id: 3, name: 'Designer Shoes', price: 159, category: 'shoes', image: '👟', rating: 4, description: 'Comfortable and stylish footwear' },
    { id: 4, name: 'Smart Phone', price: 599, category: 'electronics', image: '📱', rating: 5, description: 'Latest technology smartphone' },
    { id: 5, name: 'Wireless Headphones', price: 129, category: 'electronics', image: '🎧', rating: 4, description: 'High-quality wireless audio' },
    { id: 6, name: 'Leather Wallet', price: 89, category: 'accessories', image: '👛', rating: 5, description: 'Premium leather wallet' },
    { id: 7, name: 'Sunglasses', price: 149, category: 'accessories', image: '🕶️', rating: 4, description: 'UV protection sunglasses' },
    { id: 8, name: 'Travel Backpack', price: 179, category: 'bags', image: '🎒', rating: 5, description: 'Durable travel companion' }
  ];

  const categories = [
    { value: 'all', label: 'All Products' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'accessories', label: 'Accessories' },
    { value: 'bags', label: 'Bags' },
    { value: 'shoes', label: 'Shoes' }
  ];

  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: '0-100', label: 'Under $100' },
    { value: '100-200', label: '$100 - $200' },
    { value: '200-500', label: '$200 - $500' },
    { value: '500+', label: '$500+' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    let matchesPrice = true;
    if (priceRange !== 'all') {
      if (priceRange === '0-100') matchesPrice = product.price < 100;
      else if (priceRange === '100-200') matchesPrice = product.price >= 100 && product.price <= 200;
      else if (priceRange === '200-500') matchesPrice = product.price >= 200 && product.price <= 500;
      else if (priceRange === '500+') matchesPrice = product.price > 500;
    }

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <motion.div 
      className="products-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <motion.h1 
          className="page-title"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          Our Products
        </motion.h1>

        {/* Filters Section */}
        <motion.div 
          className="filters-section"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-controls">
            <div className="filter-group">
              <FaFilter className="filter-icon" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="filter-select"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="filter-select"
              >
                {priceRanges.map(range => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div 
          className="products-grid"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                className="product-card"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="product-image">
                  <span className="product-emoji">{product.image}</span>
                  <div className="product-actions">
                    <button className="action-btn wishlist-btn">
                      <FaHeart />
                    </button>
                  </div>
                </div>
                
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  
                  <div className="product-rating">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`star ${i < product.rating ? 'filled' : ''}`} 
                      />
                    ))}
                    <span className="rating-text">({product.rating}.0)</span>
                  </div>
                  
                  <div className="product-bottom">
                    <span className="product-price">${product.price}</span>
                    <button className="btn btn-primary add-to-cart">
                      <FaShoppingCart />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="no-products">
              <h3>No products found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          )}
        </motion.div>

        {/* Results Count */}
        <motion.div 
          className="results-count"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p>Showing {filteredProducts.length} of {products.length} products</p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Products;
