import HeroCanvas from './components/HeroCanvas'
import FeatureCanvas from './components/FeatureCanvas'
import './App.css'

const playIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M6.5 5.5L10 8l-3.5 2.5v-5z" fill="currentColor"/>
  </svg>
)

const logo = (
  <svg width="144" height="20" viewBox="0 0 144 20" fill="none">
    <text x="0" y="16" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="16" fill="#000">Handhold</text>
  </svg>
)

function FeatureCard({ badge, title, items, visual, reverse }) {
  const content = (
    <div className="feature-card-content">
      <div className="badge">{badge}</div>
      <h3>{title}</h3>
      <ul className="feature-list">
        {items.map((item, i) => (
          <li key={i}>
            <div className="feat-title">{item.title}</div>
            <div className="feat-desc">{item.desc}</div>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <div className="feature-card">
      {reverse ? visual : content}
      {reverse ? content : visual}
    </div>
  )
}

function App() {
  return (
    <>
      <div className="announcement">
        <a href="https://www.linkedin.com/posts/georgvooglaid_we-raised-3m-to-give-every-buyer-a-personal-activity-7447601753925091328-54KP" target="_blank" rel="noopener noreferrer">
          We raised €3M to grow your revenue on autopilot. Read the announcement
          <span className="arrow">&nbsp;→</span>
        </a>
      </div>

      <header>
        <div className="header-inner">
          <a href="/" aria-label="Handhold home" className="logo">{logo}</a>
          <nav>
            <button>Resources ▾</button>
            <a href="/register">Get started</a>
            <a href="/login">Sign in</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <HeroCanvas />
        <div className="hero-content">
          <h1>A dedicated guide for every buyer</h1>
          <p>AI agents running tailored demos &amp; onboarding 24/7</p>
          <div className="btn-group">
            <button className="btn-primary">
              {playIcon}
              See AI demo
            </button>
          </div>
        </div>
      </section>

      <section className="stats">
        <div>
          <div className="stat-number">60%</div>
          <div className="stat-label">reduction in bad fit sales calls</div>
        </div>
        <div>
          <div className="stat-number">20%</div>
          <div className="stat-label">month-on-month increase in total SQLs</div>
        </div>
        <div>
          <div className="stat-number">24/7</div>
          <div className="stat-label">AI-powered lead qualification &amp; engagement</div>
        </div>
      </section>

      <section className="testimonial">
        <blockquote>
          "Our sales reps are less occupied with bad fit leads, creating extra capacity for outbound, and Handhold's agent has been super useful for coverage outside of regular business hours."
        </blockquote>
        <div className="testimonial-author">
          <div className="avatar">AR</div>
          <div className="info">
            <div className="name">Alasdair Reynolds</div>
            <div className="title">Head of Growth at Parim</div>
          </div>
        </div>
      </section>

      <section className="demo-cta">
        <div className="demo-cta-inner">
          <div className="tag">AI Demo</div>
          <h2>See Handhold in action</h2>
          <p>Let our agent walk you through our product</p>
          <button className="btn-primary">Start demo</button>
        </div>
      </section>

      <section className="features">
        <div className="features-heading">
          <h2>Deploy agents across your customer journey</h2>
          <p>Most buyer journeys are full of hurdles, each contributing to drop-off. Let our agents handhold your prospects from intent to activation.</p>
        </div>

        <div className="feature-cards">
          <FeatureCard
            badge="Inbound Q&A agent"
            title="Help leads validate with AI chat"
            items={[
              { title: 'Engages visitors and answers their questions', desc: 'Discovers what customers are looking for, responds in real time, and turns curiosity into meaningful interactions.' },
              { title: 'Qualifies leads and nudges them towards next steps', desc: 'Identifies intent, filters high-value leads, and guides prospects toward the right next action.' },
              { title: 'Retains memory and passes context', desc: 'Remembers every conversation and seamlessly shares context across agents for a continuous experience.' },
            ]}
            visual={<div className="feature-card-visual"><FeatureCanvas id="qa-canvas" /></div>}
          />

          <FeatureCard
            reverse
            badge="Demo agent"
            title="Give 1:1 demos at scale with an AI expert"
            items={[
              { title: 'Runs deep-dive demo sessions', desc: 'Delivers interactive, personalised demos by showing your live product in real time.' },
              { title: 'Gathers insights from conversations', desc: 'Captures key signals, needs, and preferences directly from each interaction.' },
              { title: 'Turns visitors into customers', desc: 'Equips prospects with the knowledge they need to become buyers and gets them started.' },
            ]}
            visual={<div className="feature-card-visual"><FeatureCanvas id="demo-canvas" /></div>}
          />

          <FeatureCard
            badge="Onboarding agent"
            title="Provide tailored onboarding with an AI guide"
            items={[
              { title: 'Knows your product inside out', desc: 'Ingests your knowledge base, indexes your entire product, and keeps itself up to date.' },
              { title: 'Navigates directly inside your UI', desc: 'Shows new customers how to use your product with a second cursor.' },
              { title: 'Helps your users reach their goals', desc: 'Tailors onboarding paths for every account, boosting activation rates.' },
            ]}
            visual={<div className="feature-card-visual"><FeatureCanvas id="onboarding-canvas" /></div>}
          />
        </div>
      </section>

      <section className="steps">
        <h2>Get started in minutes</h2>
        <div className="steps-grid">
          <div className="step">
            <div className="number">1.</div>
            <p>Link your website &amp; knowledge base</p>
          </div>
          <div className="step">
            <div className="number">2.</div>
            <p>Handhold generates the agents, you refine their goals and messaging</p>
          </div>
          <div className="step">
            <div className="number">3.</div>
            <p>Deploy with a simple code snippet</p>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button className="btn-primary">Get started</button>
          <p style={{ marginTop: 12, fontSize: 13, color: 'var(--content-secondary)' }}>First version ready in minutes, go live in 1-3 days</p>
        </div>
      </section>

      <section className="footer-cta">
        <h2>Scale personalised sales<br />without growing your team</h2>
        <p>Give a dedicated guide to every buyer – Handhold agents are always available. If human touch is needed, you'll know.</p>
        <button className="btn-primary">Get started</button>

        <div className="features-3col">
          <div className="feature-3col">
            <h3>Live 24/7</h3>
            <p>Always available to interact with visitors.</p>
          </div>
          <div className="feature-3col">
            <h3>Multilingual</h3>
            <p>Supports 50+ languages.</p>
          </div>
          <div className="feature-3col">
            <h3>Tailored for each prospect</h3>
            <p>Adapts every session to the buyer.</p>
          </div>
        </div>
      </section>

      <footer>
        <p className="footer-disclaimer">
          Handhold (&ldquo;Handhold&rdquo;) provides technology and AI-powered agents designed to help businesses engage visitors, qualify inbound leads, deliver personalized product experiences, and guide users through onboarding. Handhold is a software platform and does not provide sales, marketing, legal, or advisory services.<br /><br />
          Any customer interactions, product information, or recommendations generated through Handhold agents are based on the configuration and data provided by the customer. Handhold does not control, verify, or guarantee the accuracy, completeness, or suitability of any information presented through its platform. By using this website or the Handhold platform, you acknowledge that all content is provided for informational and operational purposes only and agree to our Terms of Use and Privacy Policy.
        </p>
        <div className="footer-content">
          <div className="footer-sections">
            <h4>Handhold</h4>
            <a href="/login">Sign in</a>
            <a href="mailto:support@handhold.io">Contact us</a>
            <a href="https://handhold.notion.site/Join-Handhold-3c8ea36d30d342899737fbdcf2836f79">Careers</a>
          </div>
          <div className="footer-sections">
            <h4>Legal</h4>
            <a href="/privacy-policy">Privacy policy</a>
            <a href="/cookie-policy">Cookie policy</a>
            <a href="/responsible-disclosure-policy">Responsible disclosure</a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
