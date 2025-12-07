const signupForm = document.getElementById("signupForm");
const avatarValgEl = document.querySelectorAll(".avatar-valg");
let valgtAvatar = null;

avatarValgEl.forEach((avatar) => {
    avatar.addEventListener("click", () => {
        avatarValgEl.forEach((a) => a.classList.remove("selected"));
        avatar.classList.add("selected");
        valgtAvatar = avatar.dataset.avatar;
        console.log(valgtAvatar);
    });
});

signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (valgtAvatar == null) {
        console.log("Du må velge avatar");
        alert("Velg en avatar");
        return;
    }

    const brukernavn = document.getElementById("brukernavn").value.trim();
    const passord = document.getElementById("passord").value;
    const bekreft = document.getElementById("bekreft").value;
    const gruppeId = 1;
    const rolle = "bruker";

    console.log(brukernavn, passord, bekreft, valgtAvatar);

    if (passord !== bekreft) {
        alert("Passordene stemmer ikke");
        return;
    }

    try {
        const res = await fetch("/registrer", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                brukernavn,
                passord,
                avatar: valgtAvatar,
                gruppeId,
                rolle,
            }),
        });

        console.log(res);

        const data = await res.json();

        if (!res.ok) {
            alert(data.error);
            return;
        }

        localStorage.setItem("userId", data.userId);
        localStorage.setItem("brukernavn", data.brukernavn);
        localStorage.setItem("avatar", data.avatar);

        console.log("Registrert - userId:", data.userId);
        console.log("Registrert - avatar:", data.avatar);

        window.location.href = "/profil";
    } catch (err) {
        console.error(err);
        alert("Feil ved registrering");
    }
});
