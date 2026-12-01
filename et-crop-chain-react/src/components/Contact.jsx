import { crops, PHONE, PHONE_DISPLAY, EMAIL, INSTAGRAM } from "../data.js";
import { track } from "../analytics.js";
import { useState } from "react";

export default function Contact({ crop, setCrop }) {
  const [qty, setQty] = useState("");
  const [dest, setDest] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const msg =
      `Hello ET Crop Chain, I am interested in ${crop}.` +
      (qty ? ` Quantity: ${qty} metric tons.` : "") +
      (dest ? ` Destination: ${dest}.` : "");
    track("inquiry_whatsapp", { crop });
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <section id="contact" className="final">
      <div className="wrap">
        <div className="eyebrow">Contact us</div>
        <h2>Tell us what you need to import</h2>
        <p className="lead">
          Send the product, quantity in metric tons, destination port and preferred Incoterms. We reply within two working days.
        </p>
        <form className="inq" onSubmit={submit}>
          <label>Crop
            <select value={crop} onChange={(e) => setCrop(e.target.value)}>
              {crops.map((c) => <option key={c.name}>{c.name}</option>)}
            </select>
          </label>
          <label>Quantity (metric tons)
            <input type="number" min="1" inputMode="numeric" placeholder="e.g. 25" value={qty} onChange={(e) => setQty(e.target.value)} />
          </label>
          <label>Destination country or port
            <input placeholder="e.g. Rotterdam" value={dest} onChange={(e) => setDest(e.target.value)} />
          </label>
          <button className="btn wa" type="submit">Send on WhatsApp <span aria-hidden="true">→</span></button>
        </form>
        <div className="ways">
          <a className="way" href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer"><small>WhatsApp / Direct call</small><b>{PHONE_DISPLAY}</b></a>
          <a className="way" href={`mailto:${EMAIL}?subject=Quote%20request`}><small>Email</small><b>{EMAIL}</b></a>
          <a className="way" href={INSTAGRAM} target="_blank" rel="noopener noreferrer"><small>Instagram</small><b>@crop_chain</b></a>
        </div>
      </div>
    </section>
  );
}
