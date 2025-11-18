import { useState } from 'react'
import './FAQ.css'

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: 'What is the scheduled payments feature?',
      answer: 'Scheduled payments allow you to set up automatic transfers and bill payments at specified dates and times. You can schedule one-time or recurring payments, set reminders, and manage all your scheduled transactions from one place.'
    },
    {
      question: 'How secure is my money?',
      answer: 'We use bank-level encryption and security measures to protect your funds. All transactions are monitored 24/7, and we\'re fully regulated and insured. Your money is as safe with us as it is with a traditional bank.'
    },
    {
      question: 'What currencies are supported?',
      answer: 'We support 56+ currencies worldwide. You can hold, send, and receive money in multiple currencies, all from one account. Exchange rates are updated in real-time and fees are transparent.'
    },
    {
      question: 'How do I get started?',
      answer: 'Getting started is easy. Simply sign up for an account, verify your identity (takes just a few minutes), and you\'ll be ready to start using all our financial services. No credit check required.'
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faq">
      <div className="faq-container">
        <h2 className="faq-title">Frequently asked questions</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className={`faq-item ${openIndex === index ? 'open' : ''}`}>
              <button className="faq-question" onClick={() => toggleFAQ(index)}>
                <span>{faq.question}</span>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
