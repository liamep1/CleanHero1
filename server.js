console.log("Starter server...");

//swagger setup
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

//grunnleggende oppsett
const express = require("express");
const path = require("path");
const Database = require("better-sqlite3");
const e = require("express");
const app = express();

// Tilkoble database
const db = new Database("liam.db");

// analyserer json-data
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Swagger dokumentasjon rute
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

//login rute
app.post("/login", (req, res) => {
    const brukernavn = req.body.brukernavn;
    const passord = req.body.passord;

    if (!brukernavn || !passord) {
        return res
            .status(400)
            .json({ error: "Mangler brukernavn eller passord" });
    }

    try {
        const stmt = db.prepare(`
      SELECT id, brukernavn, avatar
      FROM bruker
      WHERE brukernavn = ? AND passord = ?
    `);

        const user = stmt.get(brukernavn, passord);

        if (!user) {
            return res
                .status(401)
                .json({ error: "Feil brukernavn eller passord" });
        }

        res.json({
            success: true,
            message: "Logget inn",
            userId: user.id,
            brukernavn: user.brukernavn,
            avatar: user.avatar,
        });
    } catch (err) {
        console.error("Feil ved innlogging:", err.message);
        res.status(500).json({ error: "Innloggingsfeil" });
    }
});

//opprette oppgave rute
app.post("/oppretteOppgaven", (req, res) => {
    let { overskrift, poeng, beskrivelse } = req.body;

    console.log("OPPRETTE OPPGAVE");
    // Får opp dataen om oppgaven i terminalen
    console.log("Mottatt data:", { overskrift, poeng, beskrivelse });

    poeng = parseInt(poeng);
    console.log("Mottatt data korrigert:", { overskrift, poeng, beskrivelse });

    //sjekker om alle felt er fylt ut
    // if (!overskrift || !poeng || !beskrivelse) {
    //     console.log("Mangler felt!");
    //     return res
    //         .status(400)
    //         .json({ error: "Alle feltene må fylles ut!!!!!" });
    // }
    // legger til i databasen
    try {
        console.log("begynner på try..");
        const stmt = db.prepare(`
            INSERT INTO oppgave (beskrivelse, verdi, overskrift)
            VALUES (?, ?, ?)
        `);
        console.log(stmt);

        const result = stmt.run(beskrivelse, poeng, overskrift);

        console.log("Oppgave opprettet med ID:", result.lastInsertRowid);

        res.json({
            success: true,
            message: "Oppgave opprettet",
            oppgaveId: result.lastInsertRowid,
        });
    } catch (err) {
        res.status(500).json({
            error: "Kunne ikke opprette oppgave",
        });
    }
});

app.post("/registrer", (req, res) => {
    const brukernavn = req.body.brukernavn;
    const passord = req.body.passord;
    const avatar = req.body.avatar || "avatar1.png";
    const rolle = req.body.rolle || "bruker";
    const gruppeId = 1;

    // Sjekk om brukernavn og passord finnes
    if (!brukernavn || !passord) {
        return res
            .status(400)
            .json({ error: "Mangler brukernavn eller passord" });
    }

    try {
        adw;
        const stmt = db.prepare(`
            INSERT INTO bruker (brukernavn, passord, rolle, avatar, gruppe_id)
            VALUES (?, ?, ?, ?, ?)
        `);

        const result = stmt.run(brukernavn, passord, rolle, avatar, gruppeId);

        if (!result || result.changes === 0) {
            return res.status(401).json({
                error: "Fikk ikke lagret, kanskje brukernavnet er tatt?",
            });
        }

        res.json({
            success: true,
            message: "Registrert",
            userId: result.lastInsertRowid,
            brukernavn: brukernavn,
            avatar: avatar,
            gruppeId: gruppeId,
        });
    } catch (err) {
        console.log("Registreringsfeil:", err.message);
        res.status(500).json({ error: "Registreringsfeil" });
    }
});
// hente oppgaver
app.get("/hentOppgaver", (req, res) => {
    try {
        const rows = db.prepare("SELECT * FROM oppgave LIMIT 50").all();
        res.json(rows);
    } catch (error) {
        console.error("Feil ved henting av oppgaver:", error.message);
        res.status(500).json({ error: "Kunne ikke hente oppgaver" });
    }
});

// hente brukere
app.get("/hentBrukere", (req, res) => {
    try {
        const rows = db.prepare("SELECT * FROM bruker").all();
        res.json(rows);
    } catch (error) {
        console.error("Feil ved henting av brukere:", error.message);
        res.status(500).json({ error: "Kunne ikke hente brukere" });
    }
});

///////////////////////////////////////
//navigasjon og ruting mellom html-sider

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "/htmlSider/login.html"));
});

app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "/htmlSider/login.html"));
});

app.get("/hjem", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "/htmlSider/hjem.html"));
});

app.get("/oppgaver", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "/htmlSider/oppgaver.html"));
});

app.get("/oppretteOppgave", (req, res) => {
    res.sendFile(
        path.join(__dirname, "public", "/htmlSider/oppretteOppgave.html")
    );
});

app.get("/leaderboard", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "/htmlSider/leaderboard.html"));
});

app.get("/profil", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "/htmlSider/profil.html"));
});

app.get("/registrer", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "/htmlSider/registrer.html"));
});

//!!!!!!!!!//
// hente min profil
// app.get('/minProfil', (req, res) => {
//   const userId = req.query.userId;

//   if (!userId) {
//     return res.status(400).json({ error: 'Mangler userId' });
//   }

//   try {
//     const stmtBruker = db.prepare(`
//       SELECT
//         b.id,
//         b.brukernavn,
//         b.rolle,
//         b.avatar,
//         g.navn AS gruppe_navn,
//         g.beskrivelse AS gruppe_beskrivelse,
//         COUNT(bto.id) AS antall_oppgaver
//       FROM bruker b
//       LEFT JOIN gruppe g
//         ON b.gruppe_id = g.id
//       LEFT JOIN bruker_tatt_oppgave bto
//         ON bto.bruker_id = b.id
//       WHERE b.id = ?
//       GROUP BY b.id, b.brukernavn, b.rolle, b.avatar, g.navn, g.beskrivelse
//     `);

//     const profil = stmtBruker.get(userId);

//     if (!profil) {
//       return res.status(404).json({ error: 'Fant ikke bruker' });
//     }

//     const stmtOppgaver = db.prepare(`
//       SELECT
//         o.overskrift,
//         o.beskrivelse
//       FROM bruker_tatt_oppgave bto
//       LEFT JOIN oppgave o
//         ON bto.oppgave_id = o.id
//       WHERE bto.bruker_id = ?
//     `);

//     const oppgaver = stmtOppgaver.all(userId);

//     res.json({
//       brukernavn: profil.brukernavn,
//       rolle: profil.rolle,
//       avatar: profil.avatar || 'image.png',
//       poeng: 0,
//       gruppeNavn: profil.gruppe_navn,
//       gruppeBeskrivelse: profil.gruppe_beskrivelse,
//       antallOppgaver: profil.antall_oppgaver,
//       oppgaver: oppgaver
//     });
//   } catch (err) {
//     console.error('Feil ved henting av profil:', err.message);
//     res.status(500).json({ error: 'Kunne ikke hente profil' });
//   }
// });

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>
    console.log(`

Adresse: http://localhost:${PORT}

`)
);
