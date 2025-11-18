import { motion } from 'framer-motion'
import './Hero.css'

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3
      }
    }
  }

  return (
    <section className="hero">
      <div className="hero-background"></div>
      <div className="hero-container">
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-text" variants={itemVariants}>
            <h1 className="hero-title">
              Travel world <span className="gradient-text">money</span>
            </h1>
            <p className="hero-subtitle">
              One app for all your financial needs. Save, spend, invest, and send money globally with ease and security.
            </p>
            <motion.button 
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Now
            </motion.button>
            <div className="hero-rating">
              <div className="stars">★★★★★</div>
              <span className="rating-text">500+ reviews</span>
            </div>
          </motion.div>
          <motion.div 
            className="hero-visuals"
            variants={itemVariants}
          >
            <motion.div 
              className="visual-card main-card"
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="phone-mockup">📱</div>
              <div className="card-label">Mobile App</div>
            </motion.div>
            <motion.div 
              className="visual-card currency-card"
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="card-icon">🌍</div>
              <div className="card-title">56+ Currencies</div>
            </motion.div>
            <motion.div 
              className="visual-card savings-card"
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="card-value">$196,000</div>
              <div className="card-label">Saving</div>
              <div className="trend-indicator">📈</div>
            </motion.div>
            <motion.div 
              className="visual-card experts-card"
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="avatars">👤👤👤</div>
              <div className="card-label">Experts Active</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
