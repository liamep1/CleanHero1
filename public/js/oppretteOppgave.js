



document.getElementById("sendOppgave").addEventListener("click", async () => {
    const overskrift = document.getElementById("overskrift").value;
    const poeng = document.getElementById("poeng").value;
    const beskrivelse = document.getElementById("beskrivelse").value;
    
    const resultat = document.getElementById("resultat");

    try {
        const res = await fetch('/oppretteOppgave', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ overskrift, poeng, beskrivelse,  
          })
        });
  
        console.log(res)
  
        const data = await res.json();
  
        if (!res.ok) {
          alert(data.error);
          return;
        }

      } catch (err) {
        console.error(err);
        alert('Feil ved opretting av oppgave');
      }


});