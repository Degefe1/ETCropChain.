// Ethiopian classical-style sound, synthesised with the Web Audio API.
// Tizita-minor pentatonic scale, krar-like plucks, masenqo-like bowed lead and a soft drone.
const scale = [0, 2, 3, 7, 8];
const root = 146.83; // D3
const seq = [0, 2, 3, 2, 1, 3, 4, 2, 0]; // one note per picture change
let ctx, master, bus;
let on = false;
let level = 0.55;

const lvl = () => level * 0.45;
const freq = (d, o) => {
  const k = Math.floor(d / 5);
  const i = ((d % 5) + 5) % 5;
  return root * Math.pow(2, (scale[i] + 12 * (k + o)) / 12);
};

function build() {
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  master = ctx.createGain();
  master.gain.value = 0;
  const comp = ctx.createDynamicsCompressor();
  master.connect(comp);
  comp.connect(ctx.destination);
  bus = ctx.createBiquadFilter();
  bus.type = "lowpass";
  bus.frequency.value = 2400;
  bus.connect(master);
  const dl = ctx.createDelay(1), fb = ctx.createGain(), wet = ctx.createGain();
  dl.delayTime.value = 0.42;
  fb.gain.value = 0.42;
  wet.gain.value = 0.4;
  bus.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(master);
  [[root / 2, "sine", 0.22], [(root / 2) * 1.003, "triangle", 0.09], [root * 0.75, "sine", 0.12]].forEach(([f, type, gain]) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = f; g.gain.value = gain;
    o.connect(g); g.connect(bus); o.start();
  });
}

function pluck(f, t, v) {
  [["triangle", 1, v], ["sine", 2, v * 0.3], ["sine", 3, v * 0.1]].forEach(([type, mult, vel]) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = f * mult; o.detune.value = (Math.random() - 0.5) * 6;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vel, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0008, t + 2.6);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + 2.7);
  });
}

function lead(f, t, dur, v) {
  const o = ctx.createOscillator(), g = ctx.createGain(), lf = ctx.createBiquadFilter();
  const vib = ctx.createOscillator(), vg = ctx.createGain();
  o.type = "sawtooth";
  o.frequency.setValueAtTime(f * 0.985, t);
  o.frequency.exponentialRampToValueAtTime(f, t + 0.25);
  lf.type = "lowpass"; lf.frequency.value = 1100; lf.Q.value = 2;
  vib.frequency.value = 5.2; vg.gain.value = f * 0.008;
  vib.connect(vg); vg.connect(o.frequency);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v, t + 0.35);
  g.gain.setValueAtTime(v, t + dur - 0.6);
  g.gain.linearRampToValueAtTime(0, t + dur);
  o.connect(lf); lf.connect(g); g.connect(bus);
  o.start(t); vib.start(t); o.stop(t + dur + 0.05); vib.stop(t + dur + 0.05);
}

/** Play one soft note for picture number i (only while music is on). */
export function chime(i) {
  if (!on || !ctx) return;
  const t = ctx.currentTime + 0.03;
  const k = i % seq.length;
  const d = seq[k];
  if (k === 0) pluck(freq(0, 0), t, 0.32);
  pluck(freq(d, 1), t, 0.42);
  if (k % 3 === 2) lead(freq(d, 1), t, 2.6, 0.07);
}

export function setPlaying(v) {
  on = v;
  if (v) {
    if (!ctx) build();
    ctx.resume();
    master.gain.setTargetAtTime(lvl(), ctx.currentTime, 1);
    chime(0);
  } else if (ctx) {
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
    setTimeout(() => { if (!on) ctx.suspend(); }, 1500);
  }
}

export function setLevel(percent) {
  level = percent / 100;
  if (ctx && on) master.gain.setTargetAtTime(lvl(), ctx.currentTime, 0.1);
}

export function pauseForHidden(hidden) {
  if (!ctx || !on) return;
  hidden ? ctx.suspend() : ctx.resume();
}
