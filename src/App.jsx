import { useEffect, useRef, useState } from "react";
import { landingContent } from "./content/landingContent";

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showContactBubble, setShowContactBubble] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowContactBubble(window.scrollY > 480);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="page-shell">
      <div className="page-backdrop" />
      <SiteHeader
        isOpen={mobileMenuOpen}
        onToggle={() => setMobileMenuOpen((current) => !current)}
        onNavigate={() => setMobileMenuOpen(false)}
      />
      <main>
        <HeroSection />
        <CredibilitySection />
        <WhySection />
        <FeaturesSection />
        <HowItWorksSection />
        <ShowcaseSection />
        <AccessSection />
        <PricingSection />
        <ComingSoonSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <FloatingContactButton visible={showContactBubble} />
    </div>
  );
}

function SiteHeader({ isOpen, onToggle, onNavigate }) {
  return (
    <header className="site-header">
      <div className="container nav-row">
        <a className="brand" href="#top" onClick={onNavigate}>
          <BrandMark />
          <span>CHAP CHAP Shop</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          onClick={onToggle}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`nav-links ${isOpen ? "is-open" : ""}`}>
          {landingContent.navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={onNavigate}>
              {link.label}
            </a>
          ))}
          <a className="button button-secondary" href={landingContent.ctas.startFree}>
            Start Free
          </a>
          <a className="button button-secondary" href={landingContent.ctas.openWebApp}>
            Open Web App
          </a>
          <a className="button button-primary" href={landingContent.ctas.downloadApp}>
            Download App
          </a>
        </nav>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="hero-section" id="top">
      <div className="container hero-layout">
        <AnimatedBlock className="hero-copy" delay={0}>
          <p className="eyebrow">{landingContent.hero.eyebrow}</p>
          <h1>{landingContent.hero.title}</h1>
          <p className="hero-description">{landingContent.hero.description}</p>
          <div className="hero-cta-row">
            <a className="button button-primary button-large" href={landingContent.ctas.downloadApp}>
              {landingContent.hero.primaryCta}
            </a>
            <a className="button button-secondary button-large" href={landingContent.ctas.openWebApp}>
              {landingContent.hero.secondaryCta}
            </a>
          </div>
          <div className="hero-badge">{landingContent.hero.badge}</div>
          <div className="hero-stat-grid">
            {landingContent.stats.map((stat, index) => (
              <CountStatCard key={stat.label} stat={stat} index={index} />
            ))}
          </div>
        </AnimatedBlock>
        <AnimatedBlock className="hero-visual" delay={160}>
          <div className="hero-visual-frame">
            <div className="hero-visual-copy">
              <span className="mini-pill">Retail-ready story section</span>
              <p>{landingContent.hero.imageNote}</p>
            </div>
            <img
              className="shop-scene-image"
              src={landingContent.hero.shopSceneImage}
              alt="Illustrated shop scene showing a woman serving a customer."
            />
            <div className="hero-floating-card hero-floating-card-top">
              <span className="mini-pill">Today</span>
              <strong>UGX 11,000</strong>
              <p>Daily sales snapshot from the app</p>
            </div>
            <div className="hero-floating-card hero-floating-card-bottom">
              <span className="mini-pill mini-pill-soft">Fast onboarding</span>
              <strong>4 simple steps</strong>
              <p>Register, sign in, sell, and record expenses.</p>
            </div>
          </div>
        </AnimatedBlock>
      </div>
    </section>
  );
}

function CredibilitySection() {
  return (
    <section className="credibility-strip">
      <div className="container credibility-layout">
        <div className="trust-copy">
          <p className="eyebrow">Built with growth in mind</p>
          <h2>Momentum that feels real from the first screen.</h2>
        </div>
        <div className="credibility-content">
          <div className="credibility-stats" aria-label="Business growth placeholders">
            {landingContent.stats.slice(0, 2).map((stat, index) => (
              <CountStatCard key={stat.label} stat={stat} index={index + 10} compact />
            ))}
          </div>
          <div className="partner-row" aria-label="Partners">
            {landingContent.partners.map((partner) => (
              <span key={partner} className="partner-pill">
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhySection() {
  return (
    <section className="section" id="why">
      <div className="container">
        <SectionHeading
          eyebrow="Why CHAP CHAP"
          title="What shop owners gain when everything is finally in one place."
          description="The page should hook visitors with outcomes, not just features, so the story here stays focused on speed, clarity, control, and confidence."
        />
        <div className="card-grid card-grid-three">
          {landingContent.gains.map((gain, index) => (
            <AnimatedBlock key={gain.title} className="info-card" delay={index * 120}>
              <div className="card-number">0{index + 1}</div>
              <h3>{gain.title}</h3>
              <p>{gain.body}</p>
            </AnimatedBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="section section-tinted" id="features">
      <div className="container">
        <SectionHeading
          eyebrow="Core product"
          title="The tools a busy business needs today."
          description="CHAP CHAP is positioned as the single app that keeps daily shop activity visible and easy to act on."
        />
        <div className="feature-grid">
          {landingContent.featureHighlights.map((feature, index) => (
            <AnimatedBlock key={feature.title} className="feature-card" delay={index * 80}>
              <span className="feature-dot" />
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </AnimatedBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <SectionHeading
          eyebrow="How it works"
          title="From sign-up to first sale in a few guided steps."
          description="This section keeps the story practical and removes fear from the onboarding journey."
        />
        <div className="steps-grid">
          {landingContent.steps.map((step, index) => (
            <AnimatedBlock key={step.title} className="step-card" delay={index * 120}>
              <div className="step-marker">
                <span>{index + 1}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </AnimatedBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShowcaseSection() {
  return (
    <section className="section section-showcase">
      <div className="container">
        <SectionHeading
          eyebrow="Product in action"
          title="Show the app first, because the product should do the selling."
          description="The screenshots you shared are now baked into a swipeable-feeling showcase with strong captions and quick scanning."
        />
        <div className="showcase-grid">
          {landingContent.showcase.map((screen, index) => (
            <AnimatedBlock key={screen.title} className="showcase-card" delay={index * 90}>
              <div className="showcase-image-wrap">
                <img src={screen.image} alt={screen.title} />
              </div>
              <div className="showcase-copy">
                <span className="mini-pill">{screen.accent}</span>
                <h3>{screen.title}</h3>
                <p>{screen.description}</p>
              </div>
            </AnimatedBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

function AccessSection() {
  return (
    <section className="section section-access" id="get-app">
      <div className="container access-layout">
        <div>
          <SectionHeading
            eyebrow="Get the application"
            title="Mobile application and web application, ready for merchants and agents."
            description="This section explains who uses what, keeps the choices simple, and gives visitors immediate next steps."
          />
        </div>
        <div className="access-grid">
          {landingContent.access.map((item, index) => (
            <AnimatedBlock key={item.title} className="access-card" delay={index * 100}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <a className="text-link" href={item.cta === "Talk to sales" ? "#contact" : "#pricing"}>
                {item.cta}
              </a>
            </AnimatedBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section className="section section-tinted" id="pricing">
      <div className="container">
        <SectionHeading
          eyebrow="Pricing"
          title="Start free now, upgrade when the business is ready."
          description="The structure supports real pricing later, while still making the growth path obvious today."
        />
        <div className="pricing-grid">
          {landingContent.pricing.map((tier, index) => (
            <AnimatedBlock
              key={tier.tier}
              className={`pricing-card ${tier.featured ? "pricing-card-featured" : ""}`}
              delay={index * 120}
            >
              <p className="pricing-tier">{tier.tier}</p>
              <h3>{tier.price}</h3>
              <p className="pricing-note">{tier.note}</p>
              <ul>
                {tier.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a className={`button ${tier.featured ? "button-primary" : "button-secondary"}`} href="#contact">
                Choose {tier.tier}
              </a>
            </AnimatedBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComingSoonSection() {
  return (
    <section className="section">
      <div className="container split-highlight">
        <AnimatedBlock className="coming-soon-panel" delay={0}>
          <p className="eyebrow">Coming soon</p>
          <h2>More power for merchants, agents, and growing businesses.</h2>
          <p>
            This keeps the roadmap visible without distracting from what the product already does well today.
          </p>
        </AnimatedBlock>
        <div className="coming-soon-list">
          {landingContent.comingSoon.map((item, index) => (
            <AnimatedBlock key={item} className="coming-soon-card" delay={index * 90}>
              {item}
            </AnimatedBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="section section-contact" id="contact">
      <div className="container contact-layout">
        <AnimatedBlock className="contact-card" delay={0}>
          <p className="eyebrow">Need help?</p>
          <h2>Talk to CHAP CHAP like you are already part of the story.</h2>
          <p>
            Use the contact bubble, send a message, or reach the team directly if you want onboarding support, pricing details, or partner conversations.
          </p>
          <div className="contact-actions">
            <a className="button button-primary" href={landingContent.ctas.whatsapp}>
              Open WhatsApp
            </a>
            <a className="button button-secondary" href={landingContent.ctas.email}>
              Email us
            </a>
          </div>
        </AnimatedBlock>
        <AnimatedBlock className="chatbot-panel" delay={150}>
          <div className="chat-message agent">
            Hello, I want to start managing my business with CHAP CHAP.
          </div>
          <div className="chat-message support">
            Great. We can help you register, get the app, record your first sale, and track expenses quickly.
          </div>
          <div className="chat-links">
            <a href={landingContent.ctas.phone}>Call support</a>
            <a href={landingContent.ctas.whatsapp}>Chat now</a>
            <a href={landingContent.ctas.openWebApp}>Open web app</a>
          </div>
        </AnimatedBlock>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-layout">
        <div className="footer-brand">
          <BrandMark />
          <div>
            <strong>CHAP CHAP Shop</strong>
            <p>Manage your business in a single app.</p>
          </div>
        </div>
        <div className="footer-column">
          <h3>Product</h3>
          {landingContent.footerLinks.product.map((item) => (
            <a key={item} href="#features">
              {item}
            </a>
          ))}
        </div>
        <div className="footer-column">
          <h3>Company</h3>
          {landingContent.footerLinks.company.map((item) => (
            <a key={item} href="#contact">
              {item}
            </a>
          ))}
        </div>
        <div className="footer-column">
          <h3>Reach us</h3>
          <a href={landingContent.ctas.email}>hello@chapchapshop.com</a>
          <a href={landingContent.ctas.phone}>+256 700 000000</a>
          <a href={landingContent.ctas.whatsapp}>WhatsApp support</a>
        </div>
      </div>
    </footer>
  );
}

function FloatingContactButton({ visible }) {
  return (
    <a
      className={`floating-contact ${visible ? "is-visible" : ""}`}
      href={landingContent.ctas.whatsapp}
      aria-label="Open contact chat"
    >
      <span>Contact us</span>
    </a>
  );
}

function CountStatCard({ stat, index, compact = false }) {
  const { displayValue, start } = useCountUp(0);

  return (
    <AnimatedBlock
      className={compact ? "hero-stat-card hero-stat-card-compact" : "hero-stat-card"}
      delay={index * 90}
      onVisible={() => start(stat.value)}
    >
      <strong>
        {formatNumber(displayValue || 0)}
        {stat.suffix}
      </strong>
      <span>{stat.label}</span>
      {stat.placeholder ? <small>Placeholder, replace with live data</small> : null}
    </AnimatedBlock>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 74 74" role="img">
        <rect x="2" y="2" width="70" height="70" rx="18" />
        <path d="M18 27L24 18H50L56 27V34C56 38.9706 51.9706 43 47 43C43.9997 43 41.342 41.5317 39.7058 39.2733C38.6303 42.0508 35.9373 44 32.8 44C29.6627 44 26.9697 42.0508 25.8942 39.2733C24.258 41.5317 21.6003 43 18.6 43C13.6294 43 9.6 38.9706 9.6 34V27H18Z" />
        <path d="M18 32H56V52C56 56.4183 52.4183 60 48 60H26C21.5817 60 18 56.4183 18 52V32Z" />
        <rect x="28" y="39" width="18" height="21" rx="3" />
      </svg>
    </span>
  );
}

function AnimatedBlock({ children, className = "", delay = 0, onVisible }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (onVisible) {
            onVisible();
          }
          observer.disconnect();
        }
      },
      { threshold: 0.16 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [onVisible]);

  return (
    <div
      ref={ref}
      className={`animated-block ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function useCountUp(initialValue) {
  const [displayValue, setDisplayValue] = useState(initialValue);
  const startedRef = useRef(false);

  const start = (targetValue) => {
    if (startedRef.current) {
      return;
    }

    startedRef.current = true;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(targetValue * eased));

      if (progress < 1) {
        window.requestAnimationFrame(tick);
      }
    };

    window.requestAnimationFrame(tick);
  };

  return { displayValue, start };
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

export default App;
