import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.1.0:0',
  releaseNotes: {
    en_US: `- Updated to Stash 1.1.0: newer, faster on-device models (Qwen3.5 with multi-token prediction, EmbeddingGemma 2, VisionPsy Nano), and much quicker answers and image descriptions.
- Link previews block requests to private and loopback IP addresses.
- The image now ships patched Node.js and an up-to-date certificate store.
- The web UI password protects the HTTP and HTTPS addresses StartOS publishes.
- Requires StartOS 0.4.3 or later.
- The first run downloads about 1.7 GB of model weights.`,
    es_ES: `- Actualizado a Stash 1.1.0: modelos locales más nuevos y rápidos (Qwen3.5 con predicción de múltiples tokens, EmbeddingGemma 2, VisionPsy Nano), con respuestas y descripciones de imágenes mucho más rápidas.
- Las vistas previas de enlaces bloquean las solicitudes a direcciones IP privadas y de bucle invertido.
- La imagen incluye ahora Node.js con parches y un almacén de certificados actualizado.
- La contraseña de la interfaz web protege las direcciones HTTP y HTTPS que publica StartOS.
- Requiere StartOS 0.4.3 o posterior.
- El primer inicio descarga unos 1,7 GB de pesos de modelos.`,
    de_DE: `- Aktualisiert auf Stash 1.1.0: neuere, schnellere lokale Modelle (Qwen3.5 mit Multi-Token-Vorhersage, EmbeddingGemma 2, VisionPsy Nano) und deutlich schnellere Antworten und Bildbeschreibungen.
- Linkvorschauen blockieren Anfragen an private IP-Adressen und Loopback-Adressen.
- Das Image enthält jetzt ein gepatchtes Node.js und einen aktuellen Zertifikatsspeicher.
- Das Passwort der Weboberfläche schützt die HTTP- und HTTPS-Adressen, die StartOS veröffentlicht.
- Erfordert StartOS 0.4.3 oder neuer.
- Beim ersten Start werden etwa 1,7 GB Modelldaten heruntergeladen.`,
    pl_PL: `- Aktualizacja do Stash 1.1.0: nowsze, szybsze modele lokalne (Qwen3.5 z przewidywaniem wielu tokenów, EmbeddingGemma 2, VisionPsy Nano) oraz znacznie szybsze odpowiedzi i opisy obrazów.
- Podgląd linków blokuje żądania do prywatnych adresów IP i adresów pętli zwrotnej.
- Obraz zawiera teraz załatany Node.js i aktualny magazyn certyfikatów.
- Hasło interfejsu webowego chroni adresy HTTP i HTTPS udostępniane przez StartOS.
- Wymaga StartOS 0.4.3 lub nowszego.
- Pierwsze uruchomienie pobiera około 1,7 GB wag modeli.`,
    fr_FR: `- Mise à jour vers Stash 1.1.0 : modèles locaux plus récents et plus rapides (Qwen3.5 avec prédiction multi-jetons, EmbeddingGemma 2, VisionPsy Nano), et des réponses et descriptions d'images bien plus rapides.
- Les aperçus de liens bloquent les requêtes vers les adresses IP privées et de bouclage.
- L'image embarque désormais un Node.js corrigé et un magasin de certificats à jour.
- Le mot de passe de l'interface web protège les adresses HTTP et HTTPS publiées par StartOS.
- Nécessite StartOS 0.4.3 ou une version ultérieure.
- Le premier démarrage télécharge environ 1,7 Go de poids de modèles.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
