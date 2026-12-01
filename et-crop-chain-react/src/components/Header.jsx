import { logo, PHONE } from "../data.js";

export default function Header() {
  return (
    <header>
      <div className="wrap nav">
        <a className="logo" href="#top">
          <img src={logo} alt="CropChain logo" />ET <span>Crop Chain</span>
        </a>
        <nav aria-label="Main">
          <a href="#products">Products</a>
          <a href="#why">Why us</a>
          <a href="#process">How we trade</a>
          <a href="#about">About us</a>
          <a className="btn wa" href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
        </nav>
      </div>
    </header>
  );
}
