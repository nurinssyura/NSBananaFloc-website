import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <h2>Nadi Subur</h2>
          <p className="tagline">
            BananaFloc+<br />
            Smart Carbon for Sustainable Biofloc
          </p>

          <p className="description">
            Supporting sustainable aquaculture through innovative
            biofloc technology and environmentally friendly carbon
            solutions.
          </p>
        </div>


        <div className="footer-contact">
          <h3>Contact</h3>

          <p>📞 Syura<br />+60 11-5956 8422</p>

          <p>💬 Irfan<br />+60 17-446 6536</p>

          <p>📧 nadisubur@gmail.com</p>

          <p>🕘 Mon – Fri<br />9:00 AM – 5:00 PM</p>
        </div>

      </div>

      <div className="footer-bottom">

        © 2026 Nadi Subur. All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;