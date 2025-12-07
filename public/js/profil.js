const profilBrukernavn = document.getElementById("profilBrukernavn");
const profilRolle = document.getElementById("profilRolle");
const profilGruppe = document.getElementById("profilGruppe");
const profilOppgaver = document.getElementById("profilOppgaver");
const loggetInnEl = document.getElementById("loggetInn");
const profilbilde = document.getElementById("profilbilde");
const oppgaveHistorikk = document.getElementById("oppgaveHistorikk");

// async function lastProfil() {
//   const userId = localStorage.getItem("userId");
//   const brukernavnLS = localStorage.getItem("brukernavn");

//   if (!userId || !brukernavnLS) {
//     if (loggetInnEl) loggetInnEl.textContent = "Du er ikke logget inn";
//     window.location.href = "/login";
//     return;
//   }

//   try {

//     const res = await fetch(`/minProfil?userId=${userId}`);
//     const data = await res.json();

//     if (!res.ok) {
//       console.error("Feil fra /minProfil:", data);
//       if (loggetInnEl) loggetInnEl.textContent = "Feil ved henting av profil";
//       return;
//     }

//     profilBrukernavn.textContent = data.brukernavn;
//     profilRolle.textContent = data.rolle || "Ikke satt";
//     profilGruppe.textContent = data.gruppeNavn || "Ingen gruppe";
//     profilOppgaver.textContent = data.antallOppgaver ?? 0;

//     // Vis avatar
//     if (profilbilde && data.avatar) {
//       profilbilde.src = `../avatarerIMG/${data.avatar}`;
//     }

//     // Vis oppgavehistorikk
//     if (oppgaveHistorikk) {
//       oppgaveHistorikk.innerHTML = "";
//       if (data.oppgaver && data.oppgaver.length > 0) {
//         data.oppgaver.forEach((oppgave) => {
//           const div = document.createElement("div");
//           div.className = "oppgave-item";
//           div.innerHTML = `
//             <h3>${oppgave.overskrift}</h3>
//             <p>${oppgave.beskrivelse}</p>
//           `;
//           oppgaveHistorikk.appendChild(div);
//         });
//       } else {
//         oppgaveHistorikk.innerHTML = "<p>Ingen oppgaver løst ennå</p>";
//       }
//     }

//     if (loggetInnEl) {
//       loggetInnEl.textContent = "Du er logget inn som " + data.brukernavn;
//     }
//   } catch (err) {
//     console.error("Teknisk feil ved henting av profil:", err);
//     if (loggetInnEl) loggetInnEl.textContent = "Teknisk feil ved henting av profil";
//   }
// }

// document.addEventListener("DOMContentLoaded", lastProfil);
