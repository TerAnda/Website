
const quotes = [
  "I just want to be the best in the world.",
  "You have to be confident.",
  "If you lose confidence, you lose the game.",
  "Sometimes you just need to take risks.",
  "Trust yourself and play your game."
];

const btn = document.getElementById("quote-btn");
const out = document.getElementById("quote-text");

if (btn && out) {
  btn.addEventListener("click", () => {
    const q = quotes[Math.floor(Math.random() * quotes.length)];
    out.textContent = q;
  });
}
