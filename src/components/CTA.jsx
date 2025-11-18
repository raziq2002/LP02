import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './CTA.css'

gsap.registerPlugin(ScrollTrigger)

function CTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const moneyRef = useRef(null)

  useEffect(() => {
    if (moneyRef.current) {
      gsap.to(moneyRef.current, {
        y: -20,
        rotation: 5,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut'
      })
    }
  }, [])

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

  return (
    <section className="cta" ref={ref}>
      <div className="cta-container">
        <motion.div 
          className="cta-content"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div className="cta-text" variants={itemVariants}>
            <h2 className="cta-title">
              Change the way you use your <span className="gradient-text">money</span>
            </h2>
            <p className="cta-description">
              Join thousands of users who are already transforming their financial lives. 
              Start your journey today and experience the future of banking.
            </p>
            <motion.button 
              className="cta-button"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Now
            </motion.button>
          </motion.div>
          <motion.div 
            className="cta-visual"
            variants={itemVariants}
          >
            <div className="money-visual" ref={moneyRef}>💰💵💴</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTA
