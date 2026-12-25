const RISPOSTE = [
  ["No, e…", "La risposta è no, e le cose vanno anche peggio. Che cosa si complica?"],
  ["No.", "La strada è chiusa. Che cosa provi adesso?"],
  ["No, ma…", "La risposta è no, però ottieni qualcosa. Che cosa?"],
  ["Sì, ma…", "La risposta è sì, però c'è un prezzo. Quale?"],
  ["Sì.", "Va come speravi. Continua la scena."],
  ["Sì, e…", "La risposta è sì, e c'è di più. Che cosa ci guadagni?"],
];
const modulo = document.getElementById("oracolo");
modulo.addEventListener("submit", (e) => {
  e.preventDefault();
  const n = Math.floor(Math.random() * 6);
  modulo.querySelector(".dado").textContent = n + 1;
  modulo.querySelector(".responso strong").textContent = RISPOSTE[n][0];
  modulo.querySelector(".responso p span").textContent = RISPOSTE[n][1];
  const d = modulo.querySelector(".dado");
  d.classList.remove("tira"); void d.offsetWidth; d.classList.add("tira");
});
