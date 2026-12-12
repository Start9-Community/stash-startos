import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.1.0:0',
  releaseNotes: {
    en_US: `- Updated to Stash 1.1.0: newer, faster on-device models (Qwen3.5 with multi-token prediction, EmbeddingGemma 2, VisionPsy Nano), and much quicker answers and image descriptions.
- Saved links can no longer make Stash fetch addresses on your local network.
- The image now ships patched Node.js and an up-to-date certificate store.
- The web UI password now protects every address of the interface, not only the HTTPS one.
- The first run downloads about 1.7 GB of model weights.`,
    es_ES: `- Actualizado a Stash 1.1.0: modelos locales más nuevos y rápidos (Qwen3.5 con predicción de múltiples tokens, EmbeddingGemma 2, VisionPsy Nano), con respuestas y descripciones de imágenes mucho más rápidas.
- Los enlaces guardados ya no pueden hacer que Stash acceda a direcciones de su red local.
- La imagen incluye ahora Node.js con parches y un almacén de certificados actualizado.
- La contraseña de la interfaz web ahora protege todas las direcciones de la interfaz, no solo la HTTPS.
- El primer inicio descarga unos 1,7 GB de pesos de modelos.`,
    de_DE: `- Aktualisiert auf Stash 1.1.0: neuere, schnellere lokale Modelle (Qwen3.5 mit Multi-Token-Vorhersage, EmbeddingGemma 2, VisionPsy Nano) und deutlich schnellere Antworten und Bildbeschreibungen.
- Gespeicherte Links können Stash nicht mehr dazu bringen, Adressen in Ihrem lokalen Netzwerk abzurufen.
- Das Image enthält jetzt ein gepatchtes Node.js und einen aktuellen Zertifikatsspeicher.
- Das Passwort der Weboberfläche schützt jetzt alle Adressen der Schnittstelle, nicht nur die HTTPS-Adresse.
- Beim ersten Start werden etwa 1,7 GB Modelldaten heruntergeladen.`,
    pl_PL: `- Aktualizacja do Stash 1.1.0: nowsze, szybsze modele lokalne (Qwen3.5 z przewidywaniem wielu tokenów, EmbeddingGemma 2, VisionPsy Nano) oraz znacznie szybsze odpowiedzi i opisy obrazów.
- Zapisane linki nie mogą już zmusić Stash do pobierania adresów z Twojej sieci lokalnej.
- Obraz zawiera teraz załatany Node.js i aktualny magazyn certyfikatów.
- Hasło interfejsu webowego chroni teraz wszystkie adresy interfejsu, nie tylko adres HTTPS.
- Pierwsze uruchomienie pobiera około 1,7 GB wag modeli.`,
    fr_FR: `- Mise à jour vers Stash 1.1.0 : modèles locaux plus récents et plus rapides (Qwen3.5 avec prédiction multi-jetons, EmbeddingGemma 2, VisionPsy Nano), et des réponses et descriptions d'images bien plus rapides.
- Les liens enregistrés ne peuvent plus amener Stash à accéder à des adresses de votre réseau local.
- L'image embarque désormais un Node.js corrigé et un magasin de certificats à jour.
- Le mot de passe de l'interface web protège désormais toutes les adresses de l'interface, pas seulement l'adresse HTTPS.
- Le premier démarrage télécharge environ 1,7 Go de poids de modèles.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
