import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaStar, FaShippingFast, FaShieldAlt, FaHeadset } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const [heroRef, heroInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [featuresRef, featuresInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [productsRef, productsInView] = useInView({ threshold: 0.1, triggerOnce: true });

  const featuredProducts = [
    { id: 1, name: 'Premium Watch', price: '$299', image: '⌚', rating: 5 },
    { id: 2, name: 'Luxury Bag', price: '$199', image: '👜', rating: 5 },
    { id: 3, name: 'Designer Shoes', price: '$159', image: '👟', rating: 4 },
    { id: 4, name: 'Smart Phone', price: '$599', image: '📱', rating: 5 }
  ];

  const features = [
    { icon: <FaShippingFast />, title: 'Free Shipping', description: 'Free delivery on orders over $100' },
    { icon: <FaShieldAlt />, title: 'Secure Payment', description: '100% secure payment processing' },
    { icon: <FaHeadset />, title: '24/7 Support', description: 'Round the clock customer support' },
    { icon: <FaStar />, title: 'Premium Quality', description: 'Only the finest quality products' }
  ];

  return (
    <motion.div 
      className="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="hero" ref={heroRef}>
        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ y: 50, opacity: 0 }}
            animate={heroInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="hero-title">
              Welcome to <span className="gradient-text">Luxuria</span>
            </h1>
            <p className="hero-subtitle">
              Discover premium products that define luxury and elegance
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">
                Shop Now
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features" ref={featuresRef}>
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ y: 30, opacity: 0 }}
            animate={featuresInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            Why Choose Luxuria?
          </motion.h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ y: 50, opacity: 0 }}
                animate={featuresInView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-products" ref={productsRef}>
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ y: 30, opacity: 0 }}
            animate={productsInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            Featured Products
          </motion.h2>
          <div className="products-grid">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                className="product-card"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={productsInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="product-image">{product.image}</div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="product-rating">
                    {[...Array(product.rating)].map((_, i) => (
                      <FaStar key={i} className="star" />
                    ))}
                  </div>
                  <p className="product-price">{product.price}</p>
                  <button className="btn btn-primary product-btn">
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="view-all">
            <Link to="/products" className="btn btn-outline">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2>Ready to Experience Luxury?</h2>
            <p>Join thousands of satisfied customers who trust Luxuria for their premium shopping needs.</p>
            <Link to="/products" className="btn btn-primary btn-large">
              Start Shopping
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
