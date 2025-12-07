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
        const oppgaver = await res.json();
        visOppgaverPåSiden(oppgaver);
    } catch (err) {
        console.error("Kunne ikke hente oppgaver:", err);
    }
}

<div id="resultatOppgaver">
    <div class="oppgave-boks"></div>
    <p>
        <strong class="oppgave-overskrift">Vask badet</strong>
        <br></br>
        <span class="oppgave-beskrivelse">vaks det grundig</span>
    </p>
</div>;

function visOppgaverPåSiden(oppgaver) {
    resultatOppgaverDiv.textContent = "";

    for (let i = 0; i < oppgaver.length; i++) {
        const item = oppgaver[i];

        const box = document.createElement("div");
        box.className = "oppgave-boks";

        const p = document.createElement("p");

        const strong = document.createElement("strong");
        strong.className = "oppgave-overskrift";
        strong.textContent = item.overskrift;

        const br = document.createElement("br");

        const span = document.createElement("span");
        span.className = "oppgave-beskrivelse";
        span.textContent = item.beskrivelse;

        p.appendChild(strong);
        p.appendChild(br);
        p.appendChild(span);

        box.appendChild(p);
        resultatOppgaverDiv.appendChild(box);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    hentBrukere();
    hentOppgaver();
});
