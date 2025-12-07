const swaggerJsdoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "CleanHero API",
            version: "1.0.0",
            description:
                "API for CleanHero-prosjektet (innlogging, brukere, oppgaver og profil).",
        },
        servers: [
            {
                url: "http://localhost:3000",
                description: "Lokal dev-server",
            },
        ],
        paths: {
            "/login": {
                post: {
                    tags: ["Auth"],
                    summary: "Logger inn en bruker",
                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["brukernavn", "passord"],
                                    properties: {
                                        brukernavn: {
                                            type: "string",
                                            example: "anders",
                                        },
                                        passord: {
                                            type: "string",
                                            example: "hemmelig123",
                                        },
                                    },
                                },
                            },
                        },
                    },
                    responses: {
                        200: {
                            description: "Innlogging vellykket",
                            content: {
                                "application/json": {
                                    schema: {
                                        type: "object",
                                        properties: {
                                            success: {
                                                type: "boolean",
                                                example: true,
                                            },
                                            message: {
                                                type: "string",
                                                example: "Logget inn",
                                            },
                                            userId: {
                                                type: "integer",
                                                example: 1,
                                            },
                                            brukernavn: {
                                                type: "string",
                                                example: "anders",
                                            },
                                        },
                                    },
                                },
                            },
                        },
                        400: {
                            description: "Mangler brukernavn eller passord",
                        },
                        401: { description: "Feil brukernavn eller passord" },
                        500: { description: "Innloggingsfeil" },
                    },
                },
            },
            "/hentBrukere": {
                get: {
                    tags: ["Brukere"],
                    summary: "Hent alle brukere",
                    responses: {
                        200: {
                            description: "Liste over brukere",
                            content: {
                                "application/json": {
                                    schema: {
                                        type: "array",
                                        items: {
                                            type: "object",
                                            properties: {
                                                id: {
                                                    type: "integer",
                                                    example: 1,
                                                },
                                                brukernavn: {
                                                    type: "string",
                                                    example: "anders",
                                                },
                                                rolle: {
                                                    type: "string",
                                                    example: "admin",
                                                },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                        500: { description: "Kunne ikke hente brukere" },
                    },
                },
            },
            "/hentOppgaver": {
                get: {
                    tags: ["Oppgaver"],
                    summary: "Hent oppgaver (maks 50)",
                    responses: {
                        200: {
                            description: "Liste over oppgaver",
                            content: {
                                "application/json": {
                                    schema: {
                                        type: "array",
                                        items: {
                                            type: "object",
                                            properties: {
                                                id: {
                                                    type: "integer",
                                                    example: 1,
                                                },
                                                overskrift: {
                                                    type: "string",
                                                    example: "Støvsug stuen",
                                                },
                                                beskrivelse: {
                                                    type: "string",
                                                    example:
                                                        "Støvsug hele stuen og under sofaen",
                                                },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                        500: { description: "Kunne ikke hente oppgaver" },
                    },
                },
            },
            "/minProfil": {
                get: {
                    tags: ["Profil"],
                    summary: "Hent profilinfo for en bruker",
                    parameters: [
                        {
                            in: "query",
                            name: "userId",
                            required: true,
                            schema: { type: "integer" },
                            description:
                                "ID til brukeren det skal hentes profil for",
                        },
                    ],
                    responses: {
                        200: {
                            description: "Profilinformasjon for brukeren",
                            content: {
                                "application/json": {
                                    schema: {
                                        type: "object",
                                        properties: {
                                            brukernavn: {
                                                type: "string",
                                                example: "anders",
                                            },
                                            rolle: {
                                                type: "string",
                                                example: "admin",
                                            },
                                            gruppeNavn: {
                                                type: "string",
                                                example: "familie",
                                            },
                                            gruppeBeskrivelse: {
                                                type: "string",
                                                example:
                                                    "Familiegruppe for test",
                                            },
                                            antallOppgaver: {
                                                type: "integer",
                                                example: 5,
                                            },
                                        },
                                    },
                                },
                            },
                        },
                        400: { description: "Mangler userId" },
                        404: { description: "Fant ikke bruker" },
                        500: { description: "Kunne ikke hente profil" },
                    },
                },
            },
            "/registrer": {
                post: {
                    tags: ["Auth"],
                    summary: "Registrer inn en bruker",
                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["brukernavn", "passord"],
                                    properties: {
                                        brukernavn: {
                                            type: "string",
                                            example: "anders",
                                        },
                                        passord: {
                                            type: "string",
                                            example: "hemmelig123",
                                        },
                                    },
                                },
                            },
                        },
                    },
                    responses: {
                        200: {
                            description: "Registrering vellykket",
                            content: {
                                "application/json": {
                                    schema: {
                                        type: "object",
                                        properties: {
                                            success: {
                                                type: "boolean",
                                                example: true,
                                            },
                                            message: {
                                                type: "string",
                                                example: "Logget inn",
                                            },
                                            userId: {
                                                type: "integer",
                                                example: 1,
                                            },
                                            brukernavn: {
                                                type: "string",
                                                example: "anders",
                                            },
                                        },
                                    },
                                },
                            },
                        },
                        400: {
                            description: "Mangler brukernavn eller passord",
                        },
                        401: { description: "Feil brukernavn eller passord" },
                        500: { description: "Registreringsfeil" },
                    },
                },
            },
        },
    },

    apis: [],
};

module.exports = swaggerJsdoc(options);
