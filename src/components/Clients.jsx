import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import './Clients.css'

function Clients() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const clients = [
    'Icert',
    'WebLogic',
    'OpenAI',
    'Raycast',
    'Zanofits'
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  }

  return (
    <section className="clients" ref={ref}>
      <div className="clients-container">
        <motion.p 
          className="clients-label"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          Trusted by
        </motion.p>
        <motion.div 
          className="clients-grid"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {clients.map((client, index) => (
            <motion.div 
              key={index} 
              className="client-logo"
              variants={itemVariants}
              whileHover={{ scale: 1.1, y: -5 }}
            >
              {client}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Clients
