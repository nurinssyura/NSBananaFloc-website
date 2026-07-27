import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact-section">

      <div className="contact-header">
        <span className="contact-badge">📞 CONTACT US</span>

        <h2>Let's Grow Better Aquaculture Together</h2>

        <p>
          Have questions about BananaFloc+ or need advice for your biofloc
          system? Our team is ready to assist you with product enquiries,
          dosage recommendations and technical support.
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <div className="info-card">
            <h3>📍 Address</h3>
            <p>
              Fakulti Sains Perikanan dan Akuakultur <br />
              Universiti Malaysia Terengganu (UMT) <br />
              21300 Kuala Nerus <br />
              Terengganu Darul Iman, Malaysia
            </p>
          </div>

          <div className="info-card">
            <h3>📞 Call</h3>
            <p>
              <strong>Syura</strong><br />
              +60 11-5956 8422
            </p>
          </div>

          <div className="info-card">
            <h3>💬 WhatsApp</h3>
            <p>
              <strong>Irfan</strong><br />
              +60 17-446 6536
            </p>
          </div>

          <div className="info-card">
            <h3>📧 Email</h3>
            <p>nadisubur@gmail.com</p>
          </div>

          <div className="info-card">
            <h3>🕘 Business Hours</h3>
            <p>
              Monday – Friday <br />
              9:00 AM – 5:00 PM
            </p>
          </div>

          <div className="info-card">
            <h3>🌐 Follow Us</h3>
            <p>
              Facebook: NadiSubur.Company <br />
              Instagram: @NadiSubur.Company
            </p>
          </div>

        </div>

        <div className="contact-form">

          <h3>Send Us a Message</h3>

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="tel"
            placeholder="Phone Number"
          />

          <textarea
            rows="6"
            placeholder="How can we help you?"
          ></textarea>

          <button>Send Message</button>

        </div>

      </div>

    </section>
  );
}

export default Contact;