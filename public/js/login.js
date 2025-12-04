const loginForm = document.getElementById('loginForm');
const loggetInn = document.getElementById('loggetInn');

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const brukernavn = document.getElementById('brukernavn').value.trim();
    const passord = document.getElementById('passord').value;

    try {
      const res = await fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brukernavn, passord })
      });

      const data = await res.json();
      
      console.log("Login response:", data);

      if (!res.ok) {
        alert(data.error || 'Feil brukernavn eller passord');
        return;
      }

      // Lagre brukerinfo i localStorage
      localStorage.setItem('userId', data.userId);
      localStorage.setItem('brukernavn', data.brukernavn);
      localStorage.setItem('avatar', data.avatar);
      
      console.log("Lagret userId:", data.userId);
      console.log("Lagret brukernavn:", data.brukernavn);
      console.log("Lagret avatar:", data.avatar);
      
      window.location.href = '/profil';
    } catch (err) {
      console.error(err);
      alert('Teknisk feil ved innlogging');
    }
  });
}

const logout = document.getElementById('logoutBtn');

if (logout) {
  logout.addEventListener('click', () => {
    localStorage.removeItem('brukernavn');
    localStorage.removeItem('userId');
    localStorage.removeItem('avatar');
    sjekkOmBrukerErLoggetInn();
    window.location.href = '/login';
  });
}

function sjekkOmBrukerErLoggetInn() {
  if (loggetInn) {
    const brukernavn = localStorage.getItem('brukernavn');
    if (brukernavn) {
      loggetInn.textContent = 'Du er logget inn som ' + brukernavn;
    } else {
      loggetInn.textContent = 'Du er ikke logget inn';
    }
  }
}

sjekkOmBrukerErLoggetInn();