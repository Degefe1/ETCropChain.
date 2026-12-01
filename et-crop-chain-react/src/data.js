import logo from "./assets/logo.jpg";
import sesame from "./assets/sesame.jpg";
import redKidney from "./assets/red-kidney-beans.jpg";
import darkKidney from "./assets/dark-red-kidney-beans.jpg";
import whiteBeans from "./assets/white-beans.jpg";
import greenCoffee from "./assets/green-coffee.jpg";
import soya from "./assets/soya-beans.jpg";
import mung from "./assets/mung-beans.jpg";
import peanuts from "./assets/peanuts.jpg";
import avocado from "./assets/avocado.jpg";
import rosemary from "./assets/rosemary.jpg";

export { logo };

// Contact details: edit here
export const PHONE = "251973223996";
export const PHONE_DISPLAY = "+251 97 322 3996";
export const EMAIL = "etcropchain@gmail.com";
export const INSTAGRAM = "https://www.instagram.com/crop_chain?igsi=N3JjcWFtMWVpMXRv";
export const ADDRESS = "Gurd Shola, Addis Ababa, Ethiopia";

// Product row (first three are the "main crops")
export const crops = [
  { name: "Sesame seeds", img: sesame, alt: "Sesame seeds", main: true, desc: "Humera and Wollega types. High purity, export-grade." },
  { name: "Red kidney beans", img: redKidney, alt: "Red kidney beans", main: true, desc: "Clean, uniform red kidney beans, packed for export." },
  { name: "Coffee beans", img: greenCoffee, alt: "Raw green coffee beans in a jute sack", main: true, desc: "Sidama, Yirgacheffe, Guji, Harar. Washed and natural, green or roasted." },
  { name: "Dark red kidney beans", img: darkKidney, alt: "Dark red kidney beans", desc: "Deep red, uniform kidney beans, packed for export." },
  { name: "White beans", img: whiteBeans, alt: "White beans", desc: "Clean, uniform white beans, packed for export." },
  { name: "Soya beans", img: soya, alt: "Soya beans", desc: "Food and feed grade, clean and export-packed." },
  { name: "Green mung beans", img: mung, alt: "Green mung beans", desc: "Uniform, machine-cleaned, packed for export." },
  { name: "Peanuts", img: peanuts, alt: "Peanuts in shell and shelled", desc: "In-shell and shelled kernels for food and oil processing." },
  { name: "Fruits and vegetables", img: avocado, alt: "Fresh avocados", desc: "Avocado and seasonal highland produce, by cold-chain air or sea freight." },
  { name: "Herbs and spices", img: rosemary, alt: "Fresh rosemary", desc: "Rosemary and other fresh or dried herbs, packed to order." },
];

// Top card stack (changes every 2 seconds)
export const deck = [
  { img: sesame, alt: "Sesame seeds", tag: "Main crop", title: "Sesame seeds", text: "Humera and Wollega types" },
  { img: redKidney, alt: "Red kidney beans", tag: "Main crop", title: "Red kidney beans", text: "Clean, uniform, export-packed" },
  { img: greenCoffee, alt: "Green coffee beans in a jute sack", tag: "Main crop", title: "Coffee beans", text: "Sidama, Yirgacheffe, Guji, Harar" },
  { img: whiteBeans, alt: "White beans", tag: "Export crop", title: "White beans", text: "Clean, uniform, export-packed" },
  { img: soya, alt: "Soya beans", tag: "Export crop", title: "Soya beans", text: "Food and feed grade" },
  { img: mung, alt: "Green mung beans", tag: "Export crop", title: "Green mung beans", text: "Uniform, machine-cleaned" },
  { img: peanuts, alt: "Peanuts", tag: "Export crop", title: "Peanuts", text: "In-shell and shelled kernels" },
  { img: avocado, alt: "Fresh avocados", tag: "Fresh produce", title: "Fruits and vegetables", text: "Cold-chain air and sea freight" },
  { img: rosemary, alt: "Fresh rosemary", tag: "Herbs", title: "Herbs and spices", text: "Fresh or dried, packed to order" },
];
