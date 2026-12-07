/* ✏️ EDIT THESE ✏️ */
const CONFIG = {
  guestName: "Taral",          // his name
  hostName: "Isha Shah",        // your name
  functionDate: "13th December",
  arrivalDate: "12th December",
  whatsappNumber: "",           // e.g. "919876543210" (country code, no + or spaces). Leave empty to hide the button.
  replyMessage: "Yes! I'll be there 💖"
};

const $ = id => document.getElementById(id);
const set = (id, v) => { const el = $(id); if (el) el.textContent = v; };

set("guestName", CONFIG.guestName); set("guestName2", CONFIG.guestName);
set("hostName", CONFIG.hostName);
set("funcDate", CONFIG.functionDate); set("d13", CONFIG.functionDate); set("d13b", CONFIG.functionDate);
set("d12", CONFIG.arrivalDate); set("arriveDate", CONFIG.arrivalDate); set("leaveDate", CONFIG.functionDate);

const reply = $("replyLink");
if (CONFIG.whatsappNumber) {
  reply.href = "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(CONFIG.replyMessage);
} else { reply.classList.add("off"); }

/* gentle floating hearts in the background */
const floaters = $("floaters");
const bits = ["💖","🌸","✨","🌷","💕"];
function floatOne() {
  const s = document.createElement("span");
  s.textContent = bits[Math.floor(Math.random() * bits.length)];
  s.style.left = Math.random() * 100 + "vw";
  s.style.fontSize = 16 + Math.random() * 22 + "px";
  s.style.animationDuration = 8 + Math.random() * 8 + "s";
  floaters.appendChild(s);
  setTimeout(() => s.remove(), 17000);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(floatOne, 900);
}

/* the happy moment */
function celebrate() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const party = ["🎉","💖","🌸","✨","🥳","🎊","🌷"];
  for (let i = 0; i < 45; i++) {
    const c = document.createElement("span");
    c.className = "confetti";
    c.textContent = party[i % party.length];
    c.style.left = Math.random() * 100 + "vw";
    c.style.fontSize = 18 + Math.random() * 20 + "px";
    c.style.animationDuration = 2.5 + Math.random() * 2.5 + "s";
    c.style.animationDelay = Math.random() * 0.8 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6500);
  }
}
function sayYes() {
  $("ask").classList.add("hidden");
  $("thanks").classList.remove("hidden");
  celebrate();
  window.scrollTo(0, 0);
}
$("yes1").addEventListener("click", sayYes);
$("yes2").addEventListener("click", sayYes);
