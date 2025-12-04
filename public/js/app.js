const resultatBrukereDiv = document.getElementById("resultatBrukere");
const resultatOppgaverDiv = document.getElementById("resultatOppgaver");

async function hentBrukere() {
  try {
    const res = await fetch("/hentBrukere");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    visBrukerePåSiden(data);
  } catch (err) {
    console.error("Kunne ikke hente brukere:", err);
  }
}

async function hentOppgaver() {
  try {
    const res = await fetch("/hentOppgaver");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    visOppgaverPåSiden(data);
  } catch (err) {
    console.error("Kunne ikke hente oppgaver:", err);
  }
}

function visBrukerePåSiden(data) {

  resultatBrukereDiv.innerHTML = ""; 

  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    const p = document.createElement("p");
    p.innerHTML = "Brukernavn: " + item.brukernavn + " [" + item.rolle + "]<br>";
    resultatBrukereDiv.appendChild(p);
  }
}

function visOppgaverPåSiden(data) {
  resultatOppgaverDiv.innerHTML = "";

  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    const p = document.createElement("p");
    p.innerHTML = "overskrift: " + item.overskrift + "<br>Beskrivelse: " + item.beskrivelse + "<br>";
    resultatOppgaverDiv.appendChild(p);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  hentBrukere();
  hentOppgaver();
});