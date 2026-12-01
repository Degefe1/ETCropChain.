import { useEffect, useRef } from "react";
import { crops } from "../data.js";
import { reduceMotion } from "../utils.js";

function Card({ crop, onPick }) {
  const ref = useRef(null);
  const tilt = (e) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(800px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg) translateZ(8px)`;
  };
  return (
    <a
      ref={ref} className="pc" href="#contact" data-p={crop.name}
      onPointerMove={tilt} onPointerLeave={() => (ref.current.style.transform = "")}
      onClick={() => onPick(crop.name)}
    >
      {crop.main && <span className="badge">Main crop</span>}
      <img src={crop.img} alt={crop.alt} />
      <div>
        <h3>{crop.name}</h3>
        <p>{crop.desc}</p>
        <em>Get spec sheet →</em>
      </div>
    </a>
  );
}

export default function Products({ onPick }) {
  const car = useRef(null);
  const s = useRef({ down: false, moved: false, px: 0, sl: 0, hold: 0, inView: false });

  const step = (d) => {
    const c = car.current.querySelector(".pc");
    car.current.scrollBy({ left: d * (c.offsetWidth + 20), behavior: reduceMotion ? "auto" : "smooth" });
  };

  useEffect(() => {
    const el = car.current, st = s.current;
    const move = (e) => {
      if (!st.down) return;
      const d = e.clientX - st.px;
      if (Math.abs(d) > 5) { st.moved = true; el.classList.add("dragging"); }
      if (st.moved) el.scrollLeft = st.sl - d;
    };
    const up = () => { if (!st.down) return; st.down = false; el.classList.remove("dragging"); };
    const hold = () => { st.hold = Date.now() + 6000; };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    ["pointerdown", "touchstart", "wheel", "keydown", "focusin"].forEach((ev) => el.addEventListener(ev, hold, { passive: true }));
    const io = new IntersectionObserver((es) => { st.inView = es[0].isIntersecting; });
    io.observe(el);
    // auto-advance one card every 2 seconds
    const id = reduceMotion ? null : setInterval(() => {
      if (!st.inView || document.hidden || Date.now() < st.hold || el.matches(":hover")) return;
      const c = el.querySelector(".pc");
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 6) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: c.offsetWidth + 20, behavior: "smooth" });
    }, 2000);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      io.disconnect();
      if (id) clearInterval(id);
    };
  }, []);

  return (
    <section id="products">
      <div className="wrap">
        <div className="eyebrow rv">Our products</div>
        <h2 className="rv">Our main crops, front and centre</h2>
        <p className="lead rv">
          Sesame, kidney beans and coffee lead our range. Swipe or drag to browse everything, and tap a card to request a spec sheet.
        </p>
        <div className="carwrap">
          <button type="button" className="arr l" aria-label="Scroll left" onClick={() => step(-1)}>←</button>
          <div
            className="car" ref={car} tabIndex={0} aria-label="Product carousel"
            onPointerDown={(e) => { if (e.pointerType !== "mouse") return; s.current.down = true; s.current.moved = false; s.current.px = e.clientX; s.current.sl = car.current.scrollLeft; }}
            onClickCapture={(e) => { if (s.current.moved) { e.preventDefault(); e.stopPropagation(); s.current.moved = false; } }}
            onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
          >
            {crops.map((c) => <Card key={c.name} crop={c} onPick={onPick} />)}
          </div>
          <button type="button" className="arr r" aria-label="Scroll right" onClick={() => step(1)}>→</button>
        </div>
        <p className="hint c">Swipe or drag to see more crops</p>
      </div>
    </section>
  );
}
