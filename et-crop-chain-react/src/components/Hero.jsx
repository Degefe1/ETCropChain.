import { useCallback, useEffect, useRef, useState } from "react";
import { deck } from "../data.js";
import { chime } from "../audio.js";
import { reduceMotion } from "../utils.js";

const DECK_MS = 2000; // picture changes every 2 seconds

function Deck() {
  const n = deck.length;
  const [act, setAct] = useState(0);
  const [dx, setDx] = useState(0);
  const [drag, setDrag] = useState(false);
  const dragging = useRef(false);
  const hover = useRef(false);
  const startX = useRef(0);
  const firstRun = useRef(true);

  const go = useCallback((k) => setAct((a) => (a + k + n) % n), [n]);

  // soft classical note on every picture change (when music is on)
  useEffect(() => {
    if (firstRun.current) { firstRun.current = false; return; }
    chime(act);
  }, [act]);

  // auto-advance
  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => {
      if (!dragging.current && !hover.current && !document.hidden) go(1);
    }, DECK_MS);
    return () => clearInterval(id);
  }, [go]);

  const down = (e) => {
    dragging.current = true;
    startX.current = e.clientX;
    setDrag(true);
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {}
  };
  const move = (e) => { if (dragging.current) setDx(e.clientX - startX.current); };
  const end = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if (dx < -50) go(1); else if (dx > 50) go(-1);
    setDx(0);
    setDrag(false);
  };

  const style = (rel) => {
    let x = 0, z = 0, r = 0, s = 1, op = 1;
    if (rel === 0) { x = drag ? dx : 0; r = x * 0.04; }
    else if (rel === 1) { x = 40; z = -90; r = -10; s = 0.95; }
    else if (rel === n - 1) { x = -40; z = -150; r = 10; s = 0.9; }
    else { z = -240; s = 0.85; op = 0; }
    return { zIndex: n - rel, opacity: op, transform: `translateX(${x}px) translateZ(${z}px) rotateY(${r}deg) scale(${s})` };
  };

  return (
    <div className="deckwrap">
      <div
        className="deck" tabIndex={0} role="group" aria-label="Main crops. Swipe or use arrow keys."
        onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end}
        onMouseEnter={() => (hover.current = true)} onMouseLeave={() => (hover.current = false)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
      >
        {deck.map((c, i) => {
          const rel = (i - act + n) % n;
          return (
            <div key={c.title} className={"dcard" + (rel === 0 ? " front" : "") + (drag && rel === 0 ? " drag" : "")} style={style(rel)}>
              <img src={c.img} alt={c.alt} draggable="false" />
              <div className="cap"><small>{c.tag}</small><h3>{c.title}</h3><p>{c.text}</p></div>
            </div>
          );
        })}
      </div>
      <div className="prog">
        <i key={act} style={reduceMotion ? undefined : { animation: `fill ${DECK_MS}ms linear forwards` }} />
      </div>
      <div className="dctl">
        <button type="button" aria-label="Previous crop" onClick={() => go(-1)}>←</button>
        <span className="dots">{deck.map((c, i) => <i key={c.title} className={i === act ? "on" : ""} />)}</span>
        <button type="button" aria-label="Next crop" onClick={() => go(1)}>→</button>
      </div>
      <p className="hint">Swipe or drag the cards</p>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="herobg" aria-hidden="true"></div>
      <svg className="topo" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff" strokeWidth="1.2" aria-hidden="true">
        <path d="M-20 420C120 330 220 470 360 380S600 300 820 380" />
        <path d="M-20 360C120 270 220 410 360 320S600 240 820 320" />
        <path d="M-20 300C120 210 220 350 360 260S600 180 820 260" />
        <path d="M-20 240C120 150 220 290 360 200S600 120 820 200" />
        <path d="M-20 480C120 390 220 530 360 440S600 360 820 440" />
        <path d="M-20 540C120 450 220 590 360 500S600 420 820 500" />
      </svg>
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">Ethiopia · Global B2B export hub</div>
          <h1>Your direct link to Ethiopia’s finest agricultural exports</h1>
          <p className="lead">
            We connect verified growers and exporters with importers, roasters, wholesalers and food processors.
            Coffee, oilseeds, pulses, fruit, vegetables and herbs, traced from the farm gate to your port.
          </p>
          <div className="cta">
            <a className="btn gold" href="#products">Explore products <span aria-hidden="true">→</span></a>
            <a className="btn ghost" href="#contact">Contact us</a>
          </div>
        </div>
        <Deck />
      </div>
    </section>
  );
}
