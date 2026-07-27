import "./Specifications.css";
import bottle from "../../assets/images/bottle.png";

function Specifications() {
  return (
    <section id="product" className="specs">

      <div className="spec-left">
        <img src={bottle} alt="EcoCarbon+" />
      </div>

      <div className="spec-right">

        <span className="spec-badge">Product Specifications</span>

        <h2>BananaFloc+</h2>

        <table>
          <tbody>

            <tr>
              <td>Product Form</td>
              <td>Liquid Carbon Concentrate</td>
            </tr>

            <tr>
              <td>Volume</td>
              <td>500 mL</td>
            </tr>

            <tr>
              <td>Carbon Source</td>
              <td>Banana Waste</td>
            </tr>

            <tr>
              <td>Application</td>
              <td>Biofloc Aquaculture</td>
            </tr>

            <tr>
              <td>Suitable For</td>
              <td>Tilapia, Catfish & Freshwater Fish</td>
            </tr>

            <tr>
              <td>Storage</td>
              <td>Store in a cool, dry place</td>
            </tr>

          </tbody>
        </table>

      </div>

    </section>
  );
}

export default Specifications;