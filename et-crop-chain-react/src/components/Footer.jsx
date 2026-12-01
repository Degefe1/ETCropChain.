import { ADDRESS, EMAIL, PHONE_DISPLAY } from "../data.js";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} ET Crop Chain · {ADDRESS}</span>
        <span>
          <a href={`tel:+${PHONE_DISPLAY.replace(/\D/g, "")}`}>{PHONE_DISPLAY}</a> · <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </span>
      </div>
    </footer>
  );
}
