import { useConsent } from "./ConsentContext.jsx";

export default function PrivacyLinks() {
  const { openSettings } = useConsent();
  return (
    <nav className="privacy-links" aria-label="Privacidade">
      <a href="/politica-de-privacidade">Política de Privacidade</a>
      <a href="/politica-de-cookies">Política de Cookies</a>
      <button type="button" onClick={openSettings}>Preferências de cookies</button>
    </nav>
  );
}
