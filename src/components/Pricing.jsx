import './Pricing.css'

function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: '$9',
      period: '/month',
      description: 'Perfect for personal projects and small websites',
      features: [
        '5 Projects',
        '10GB Storage',
        '50GB Bandwidth',
        'Basic Support',
        'SSL Certificate'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: '$29',
      period: '/month',
      description: 'Ideal for growing businesses and teams',
      features: [
        'Unlimited Projects',
        '100GB Storage',
        '500GB Bandwidth',
        'Priority Support',
        'SSL Certificate',
        'CDN Included',
        'Daily Backups'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '$99',
      period: '/month',
      description: 'For large-scale applications and enterprises',
      features: [
        'Unlimited Everything',
        '1TB Storage',
        'Unlimited Bandwidth',
        '24/7 Support',
        'Dedicated Manager',
        'Advanced Security',
        'Custom SLA'
      ],
      popular: false
    }
  ]

  return (
    <section className="pricing">
      <div className="pricing-container">
        <h2 className="pricing-title">
          Simple, transparent <span className="gradient-text">pricing</span>
        </h2>
        <p className="pricing-subtitle">
          Choose the plan that's right for you. All plans include a 14-day free trial.
        </p>
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price">
                <span className="price-amount">{plan.price}</span>
                <span className="price-period">{plan.period}</span>
              </div>
              <p className="plan-description">{plan.description}</p>
              <ul className="plan-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="check-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`plan-cta ${plan.popular ? 'cta-primary' : 'cta-secondary'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
