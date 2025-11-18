import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Statistics.css'

gsap.registerPlugin(ScrollTrigger)

function Statistics() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [volumeCount, setVolumeCount] = useState(0)
  const [usersCount, setUsersCount] = useState(0)

  useEffect(() => {
    if (isInView) {
      // Animate $14B
      gsap.to({ value: 14 }, {
        value: 14,
        duration: 2,
        ease: 'power2.out',
        onUpdate: function() {
          setVolumeCount(this.targets()[0].value.toFixed(0))
        }
      })

      // Animate 23k+
      gsap.to({ value: 0 }, {
        value: 23,
        duration: 2,
        ease: 'power2.out',
        delay: 0.3,
        onUpdate: function() {
          setUsersCount(this.targets()[0].value.toFixed(0))
        }
      })
    }
  }, [isInView])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    }
  }

  return (
    <section className="statistics" ref={ref}>
      <div className="statistics-container">
        <motion.div 
          className="statistics-content"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <div className="stats-numbers">
            <motion.div className="stat-item" variants={itemVariants}>
              <div className="stat-value">${volumeCount}B</div>
              <div className="stat-label">Total Volume</div>
            </motion.div>
            <motion.div className="stat-item" variants={itemVariants}>
              <div className="stat-value">{usersCount}k+</div>
              <div className="stat-label">Active Users</div>
            </motion.div>
          </div>
          <motion.div 
            className="statistics-text"
            variants={itemVariants}
          >
            <h2 className="statistics-title">Market and build the solutions</h2>
            <p className="statistics-description">
              We're building the future of finance, one transaction at a time. 
              Join thousands of users who trust us with their financial journey.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Statistics
