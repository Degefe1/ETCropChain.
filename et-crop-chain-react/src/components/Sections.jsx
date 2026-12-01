import { logo } from "../data.js";

export function TrustBar() {
  return (
    <div className="bar">
      <div className="wrap">
        <b>Standards and documents we work with</b>
        <span>ECX grading</span>
        <span>Non-GMO certificate</span>
        <span>Phytosanitary certificates</span>
        <span>Certificate of origin</span>
      </div>
    </div>
  );
}

const features = [
  ["01", "Direct from origin", "We work with growers, cooperatives and exporters, so you skip extra middle layers."],
  ["02", "Strict quality checks", "Samples, grading and optional third-party inspection before any lot is loaded."],
  ["03", "Transparent logistics", "Clear Incoterms, packing lists and shipment updates from warehouse to port."],
  ["04", "Global compliance", "Export documents and origin data prepared to meet import requirements."],
];

export function Why() {
  return (
    <section id="why" className="why">
      <div className="wrap">
        <div className="eyebrow rv">Why ET Crop Chain</div>
        <h2 className="rv">Sourcing you can rely on</h2>
        <div className="feats">
          {features.map(([n, t, p]) => (
            <div className="feat rv" key={n}><i>{n}</i><h3>{t}</h3><p>{p}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  ["Source and sample", "Tell us your crop, grade and volume. We match you with partner cooperatives and send samples for cupping or lab testing."],
  ["Inspect and contract", "Agree price and terms (FOB, LC or TT). Quality and quantity are verified before loading."],
  ["Ship and deliver", "Goods move to Djibouti Port or by air cargo with phytosanitary certificate, origin certificate and bill of lading."],
];

export function Process() {
  return (
    <section id="process">
      <div className="wrap">
        <div className="eyebrow rv">Origin to port</div>
        <h2 className="rv">Three steps from farm to your warehouse</h2>
        <div className="steps">
          {steps.map(([t, p], i) => (
            <div className="step rv" key={t}><b>{i + 1}</b><h3>{t}</h3><p>{p}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="why">
      <div className="wrap about">
        <div className="logocard rv"><img src={logo} alt="CropChain logo" /></div>
        <div>
          <div className="eyebrow rv">About us</div>
          <h2 className="rv">Empowering Ethiopian agriculture through direct global market access</h2>
          <p className="lead rv">
            ET Crop Chain links Ethiopian growers and exporters of coffee, oilseeds, pulses, fruit, vegetables and herbs
            with international buyers. We make trading simple, transparent and dependable for both sides.
          </p>
          <div className="abt">
            <div className="rv"><h3>Our mission</h3><p>Give Ethiopian producers a direct, fair route to global markets, and give buyers reliable, well-documented supply.</p></div>
            <div className="rv"><h3>Local expertise</h3><p>Based in Addis Ababa, with knowledge of Ethiopia’s growing regions and the Ethiopian Commodity Exchange (ECX).</p></div>
            <div className="rv"><h3>Partner network</h3><p>Grower cooperatives, storage facilities and logistics partners working together from farm to port.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
