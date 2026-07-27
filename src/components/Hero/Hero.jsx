import "./Hero.css";
import bottle from "../../assets/images/bottle.png";

function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-left">

        <span className="badge">
          Sustainable Aquaculture Innovation
        </span>

        <h1>
          Smart Carbon for
          <br />
          Sustainable Biofloc
        </h1>

        <p>
          BananaFloc+ is a natural carbon source developed by
          Nadi Subur to improve biofloc formation,
          enhance water quality and support healthier fish growth.
        </p>

        <div className="hero-buttons">

          <a href="#product" className="primary-btn">
            Explore Product
          </a>

          <a href="#dosage" className="secondary-btn">
            Dosage Calculator
          </a>

        </div>

      </div>

      <div className="hero-right">
        <img src={bottle} alt="BananaFloc Bottle" />
      </div>

    </section>
  );
}

export default Hero;