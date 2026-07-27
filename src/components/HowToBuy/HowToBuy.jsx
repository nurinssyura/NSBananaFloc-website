import "./HowToBuy.css";

function HowToBuy() {
  return (
    <section className="buy-section">

      <div className="buy-header">
        <span className="buy-badge">🛒 ORDER NOW</span>

        <h2>How to Buy BananaFloc+</h2>

        <p>
          Getting started with BananaFloc+ is simple. Follow these four easy
          steps and our team will help you choose the right solution for your
          aquaculture farm.
        </p>
      </div>

      <div className="buy-steps">

        <div className="step-card">
          <div className="step-number">1</div>
          <h3>Contact Us</h3>
          <p>
            Reach us via WhatsApp, phone or email to enquire about BananaFloc+.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">2</div>
          <h3>Tell Us About Your Farm</h3>
          <p>
            Share your pond volume, fish species and current water condition.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">3</div>
          <h3>Receive Recommendation</h3>
          <p>
            Our team will recommend the correct BananaFloc+ dosage and usage
            schedule.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">4</div>
          <h3>Fast Delivery</h3>
          <p>
            Complete your order and we'll arrange delivery across Malaysia.
          </p>
        </div>

      </div>

      <div className="buy-buttons">

        <a
          href="https://wa.me/60174466536"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn"
        >
          💬 Order via WhatsApp
        </a>

        <a
          href="mailto:nadisubur@gmail.com"
          className="email-btn"
        >
          📧 Send Email
        </a>

      </div>

    </section>
  );
}

export default HowToBuy;