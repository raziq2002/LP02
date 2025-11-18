import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'
import './Header.css'

function Header() {
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)
  const headerOpacity = useTransform(scrollY, [0, 100], [0.8, 1])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 }
    }
  }

  return (
    <motion.header 
      className="header"
      style={{ opacity: headerOpacity }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }}
    >
      <div className="header-container">
        <motion.div 
          className="logo"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <span className="logo-text">Ascone</span>
        </motion.div>
        <motion.nav 
          className="nav"
          variants={navVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.a href="#explore" className="nav-link" variants={itemVariants} whileHover={{ y: -2 }}>Explore</motion.a>
          <motion.a href="#accounts" className="nav-link" variants={itemVariants} whileHover={{ y: -2 }}>Accounts</motion.a>
          <motion.a href="#company" className="nav-link" variants={itemVariants} whileHover={{ y: -2 }}>Company</motion.a>
          <motion.a href="#login" className="nav-link" variants={itemVariants} whileHover={{ y: -2 }}>Login</motion.a>
        </motion.nav>
        <motion.button 
          className="signup-btn"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          Sign Up
        </motion.button>
      </div>
    </motion.header>
  )
}

export default Header
