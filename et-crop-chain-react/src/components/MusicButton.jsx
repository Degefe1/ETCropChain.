import { useEffect, useState } from "react";
import { setPlaying, setLevel, pauseForHidden } from "../audio.js";

export default function MusicButton() {
  const [on, setOn] = useState(false);
  const [vol, setVol] = useState(55);

  useEffect(() => {
    const h = () => pauseForHidden(document.hidden);
    document.addEventListener("visibilitychange", h);
    return () => document.removeEventListener("visibilitychange", h);
  }, []);

  const toggle = () => {
    setPlaying(!on);
    setOn(!on);
  };

  return (
    <div className="snd">
      <button type="button" aria-pressed={on} aria-label={on ? "Turn music off" : "Play Ethiopian classical music"} onClick={toggle}>
        <b className="bars"><i></i><i></i><i></i></b>
        <span>{on ? "Music on" : "Music off"}</span>
      </button>
      <input
        type="range" min="0" max="100" value={vol} aria-label="Music volume"
        onChange={(e) => { setVol(+e.target.value); setLevel(+e.target.value); }}
      />
    </div>
  );
}
