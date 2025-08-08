import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaUser, FaComment, FaThumbsUp, FaQuoteLeft } from 'react-icons/fa';
import './Feedback.css';

const Feedback = () => {
  const [feedbackForm, setFeedbackForm] = useState({
    name: '',
    email: '',
    rating: 5,
    title: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const existingFeedbacks = [
    {
      id: 1,
      name: 'Sarah Johnson',
      rating: 5,
      title: 'Excellent Quality Products',
      message: 'I am absolutely thrilled with my purchase from Luxuria. The quality exceeded my expectations and the customer service was outstanding!',
      date: '2024-01-15',
      verified: true
    },
    {
      id: 2,
      name: 'Michael Chen',
      rating: 5,
      title: 'Fast Shipping & Great Experience',
      message: 'Ordered a watch and it arrived within 2 days. The packaging was premium and the product quality is top-notch. Highly recommended!',
      date: '2024-01-12',
      verified: true
    },
    {
      id: 3,
      name: 'Emily Davis',
      rating: 4,
      title: 'Beautiful Design',
      message: 'Love the aesthetic of the products. The website is easy to navigate and the checkout process was smooth. Will definitely shop again.',
      date: '2024-01-10',
      verified: true
    },
    {
      id: 4,
      name: 'David Wilson',
      rating: 5,
      title: 'Premium Shopping Experience',
      message: 'From browsing to delivery, everything was perfect. The attention to detail in both product and service is remarkable.',
      date: '2024-01-08',
      verified: true
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFeedbackForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRatingChange = (rating) => {
    setFeedbackForm(prev => ({
      ...prev,
      rating
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setSubmitStatus('success');
      setIsSubmitting(false);
      setFeedbackForm({
        name: '',
        email: '',
        rating: 5,
        title: '',
        message: ''
      });
      
      setTimeout(() => {
        setSubmitStatus('');
      }, 3000);
    }, 2000);
  };

  const renderStars = (rating, interactive = false, size = 'normal') => {
    const starSize = size === 'large' ? 'star-large' : size === 'small' ? 'star-small' : '';
    
    return [...Array(5)].map((_, i) => (
      <FaStar
        key={i}
        className={`star ${starSize} ${i < rating ? 'filled' : ''} ${interactive ? 'interactive' : ''}`}
        onClick={interactive ? () => handleRatingChange(i + 1) : undefined}
      />
    ));
  };

  return (
    <motion.div 
      className="feedback-page"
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
          Customer Feedback
        </motion.h1>

        <motion.p 
          className="page-subtitle"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Your opinion matters to us. Share your experience and help us improve our service.
        </motion.p>

        <div className="feedback-content">
          {/* Feedback Form */}
          <motion.div 
            className="feedback-form-section"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="form-container">
              <h2><FaComment /> Share Your Experience</h2>
              <form className="feedback-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={feedbackForm.name}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={feedbackForm.email}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="rating-label">Your Rating</label>
                  <div className="rating-input">
                    {renderStars(feedbackForm.rating, true, 'large')}
                    <span className="rating-text">({feedbackForm.rating}/5)</span>
                  </div>
                </div>

                <div className="form-group">
                  <input
                    type="text"
                    name="title"
                    placeholder="Review Title"
                    value={feedbackForm.title}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Tell us about your experience..."
                    value={feedbackForm.message}
                    onChange={handleInputChange}
                    required
                    rows="5"
                    className="form-textarea"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <FaThumbsUp />
                      Submit Feedback
                    </>
                  )}
                </button>

                {submitStatus === 'success' && (
                  <motion.div 
                    className="success-message"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    Thank you for your feedback! It helps us improve our service.
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>

          {/* Existing Feedbacks */}
          <motion.div 
            className="existing-feedbacks"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2><FaQuoteLeft /> What Our Customers Say</h2>
            <div className="feedbacks-list">
              {existingFeedbacks.map((feedback, index) => (
                <motion.div
                  key={feedback.id}
                  className="feedback-card"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                >
                  <div className="feedback-header">
                    <div className="user-info">
                      <div className="user-avatar">
                        <FaUser />
                      </div>
                      <div className="user-details">
                        <h4>{feedback.name}</h4>
                        <span className="feedback-date">{feedback.date}</span>
                      </div>
                    </div>
                    <div className="feedback-rating">
                      {renderStars(feedback.rating, false, 'small')}
                    </div>
                  </div>
                  
                  <div className="feedback-content">
                    <h3>{feedback.title}</h3>
                    <p>{feedback.message}</p>
                  </div>
                  
                  {feedback.verified && (
                    <div className="verified-badge">
                      ✓ Verified Purchase
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div 
          className="feedback-stats"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">4.8</div>
              <div className="stat-label">Average Rating</div>
              <div className="stat-stars">{renderStars(5)}</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">1,234</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">98%</div>
              <div className="stat-label">Satisfaction Rate</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Customer Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Feedback;
