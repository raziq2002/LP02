import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const footerLinks = {
    support: [
      { name: 'Help Center', href: '#' },
      { name: 'Contact Us', href: '#' },
      { name: 'Live Chat', href: '#' },
      { name: 'Status', href: '#' }
    ],
    help: [
      { name: 'Getting Started', href: '#' },
      { name: 'Guides', href: '#' },
      { name: 'Tutorials', href: '#' },
      { name: 'API Docs', href: '#' }
    ],
    finance: [
      { name: 'Pricing', href: '#' },
      { name: 'Fees', href: '#' },
      { name: 'Security', href: '#' },
      { name: 'Compliance', href: '#' }
    ],
    company: [
      { name: 'About', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' }
    ]
  }

  const socialLinks = [
    { name: 'Twitter', icon: '𝕏' },
    { name: 'LinkedIn', icon: '💼' },
    { name: 'Instagram', icon: '📷' },
    { name: 'Facebook', icon: '👥' }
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
      transition: { duration: 0.4 }
    }
  }

  return (
    <footer className="footer" ref={ref}>
      <div className="footer-container">
        <motion.div 
          className="footer-content"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div className="footer-brand" variants={itemVariants}>
            <h3 className="brand-name">Ascone</h3>
            <p className="brand-tagline">
              The modern way to manage your money. Secure, simple, and built for you.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <motion.a 
                  key={index} 
                  href="#" 
                  className="social-link" 
                  aria-label={social.name}
                  variants={itemVariants}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div className="footer-links" variants={containerVariants}>
            <motion.div className="footer-column" variants={itemVariants}>
              <h4 className="footer-column-title">Support</h4>
              <ul className="footer-column-links">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <motion.a 
                      href={link.href}
                      whileHover={{ x: 5 }}
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div className="footer-column" variants={itemVariants}>
              <h4 className="footer-column-title">Help</h4>
              <ul className="footer-column-links">
                {footerLinks.help.map((link, index) => (
                  <li key={index}>
                    <motion.a 
                      href={link.href}
                      whileHover={{ x: 5 }}
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div className="footer-column" variants={itemVariants}>
              <h4 className="footer-column-title">Finance</h4>
              <ul className="footer-column-links">
                {footerLinks.finance.map((link, index) => (
                  <li key={index}>
                    <motion.a 
                      href={link.href}
                      whileHover={{ x: 5 }}
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div className="footer-column" variants={itemVariants}>
              <h4 className="footer-column-title">Company</h4>
              <ul className="footer-column-links">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <motion.a 
                      href={link.href}
                      whileHover={{ x: 5 }}
                    >
                      {link.name}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="copyright">
            © {currentYear} Ascone. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
