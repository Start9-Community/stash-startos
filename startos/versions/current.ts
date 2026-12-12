import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.0.1:7',
  releaseNotes: {
    en_US: `- The web UI password now protects every address of the interface, not only the HTTPS one.
- Internal updates (start-sdk 5.0.1).`,
    es_ES: `- La contraseña de la interfaz web ahora protege todas las direcciones de la interfaz, no solo la HTTPS.
- Actualizaciones internas (start-sdk 5.0.1).`,
    de_DE: `- Das Passwort der Weboberfläche schützt jetzt alle Adressen der Schnittstelle, nicht nur die HTTPS-Adresse.
- Interne Aktualisierungen (start-sdk 5.0.1).`,
    pl_PL: `- Hasło interfejsu webowego chroni teraz wszystkie adresy interfejsu, nie tylko adres HTTPS.
- Aktualizacje wewnętrzne (start-sdk 5.0.1).`,
    fr_FR: `- Le mot de passe de l'interface web protège désormais toutes les adresses de l'interface, pas seulement l'adresse HTTPS.
- Mises à jour internes (start-sdk 5.0.1).`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
