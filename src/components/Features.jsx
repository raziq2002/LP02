import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Features.css'

gsap.registerPlugin(ScrollTrigger)

function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const barRefs = useRef([])

  useEffect(() => {
    if (isInView) {
      barRefs.current.forEach((bar, index) => {
        if (bar) {
          gsap.fromTo(
            bar,
            { height: 0 },
            {
              height: bar.dataset.height || '100%',
              duration: 1,
              delay: index * 0.1,
              ease: 'power2.out'
            }
          )
        }
      })
    }
  }, [isInView])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  const cardVariantsRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  return (
    <section className="features" ref={ref}>
      <div className="features-container">
        <motion.h2 
          className="features-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          One app for all your <span className="gradient-text">money</span> things
        </motion.h2>
        <motion.p 
          className="features-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Everything you need to manage your finances in one powerful platform.
        </motion.p>
        <motion.div 
          className="features-showcase"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div 
            className="feature-card savings-feature"
            variants={cardVariants}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="feature-icon-large">📈</div>
            <h3 className="feature-card-title">Grow savings faster</h3>
            <div className="feature-value">$10,000</div>
            <div className="feature-graph">
              <div className="bar-chart">
                <div 
                  ref={el => barRefs.current[0] = el}
                  className="bar" 
                  data-height="60%"
                  style={{ height: '0%' }}
                ></div>
                <div 
                  ref={el => barRefs.current[1] = el}
                  className="bar" 
                  data-height="80%"
                  style={{ height: '0%' }}
                ></div>
                <div 
                  ref={el => barRefs.current[2] = el}
                  className="bar" 
                  data-height="100%"
                  style={{ height: '0%' }}
                ></div>
                <div 
                  ref={el => barRefs.current[3] = el}
                  className="bar" 
                  data-height="75%"
                  style={{ height: '0%' }}
                ></div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            className="feature-card global-feature"
            variants={cardVariantsRight}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="feature-icon-large">🌍</div>
            <h3 className="feature-card-title">Send across the global</h3>
            <div className="transfer-amounts">
              <motion.div 
                className="transfer-item"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <span className="flag">🇺🇸</span>
                <span className="amount">$25,000</span>
              </motion.div>
              <motion.div 
                className="transfer-item"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                <span className="flag">🇩🇪</span>
                <span className="amount">$40,000</span>
              </motion.div>
            </div>
            <div className="money-icon">💵</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Features
