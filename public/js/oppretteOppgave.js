document.getElementById("sendOppgave").addEventListener("click", async () => {
    const overskrift = document.getElementById("overskrift").value.trim();
    const poeng = document.getElementById("poeng").value;
    const beskrivelse = document.getElementById("beskrivelse").value.trim();
    const resultat = document.getElementById("resultat");

    console.log(overskrift + poeng + beskrivelse);

    // Er feltene fylt ut?
    if (!overskrift || !poeng || !beskrivelse) {
        resultat.textContent = "Alle feltene må fylles ut!";
        return;
    }
    // Er poeng et tall og minst 10?
    if (poeng < 10) {
        resultat.textContent = "Poeng må være minst 10!";
        return;
    }

    try {
        const res = await fetch("/oppretteOppgaven", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ overskrift, poeng, beskrivelse }),
        });

        console.log("Response status:", res.status);

        const data = await res.json();
        console.log("Response data:", data);

        if (!res.ok) {
            resultat.textContent =
                data.error || "Feil ved oppretting av oppgave";
            return;
        }

        // Suksess!
        resultat.textContent = "Oppgave opprettet";

        // Tøm skjemaet
        document.getElementById("overskrift").value = "";
        document.getElementById("poeng").value = "";
        document.getElementById("beskrivelse").value = "";
    } catch (err) {
        console.error("Feil:", err);
        resultat.textContent = "Teknisk feil ved oppretting av oppgave";
    }
});
