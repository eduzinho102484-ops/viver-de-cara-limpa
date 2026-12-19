import { useEffect, useRef, useState } from "react";
import { ALL_OPTIONAL, NO_OPTIONAL, useConsent } from "./ConsentContext.jsx";

export default function ConsentInterface() {
  const { preferences, persisted, savePreferences, settingsOpen, openSettings, closeSettings } = useConsent();
  const [draft, setDraft] = useState(NO_OPTIONAL);
  const bannerRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const banner = bannerRef.current;
    if (!banner) return undefined;
    const root = document.documentElement;
    const measure = () => root.style.setProperty("--consent-banner-height", `${banner.getBoundingClientRect().height}px`);
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(banner);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
      root.style.removeProperty("--consent-banner-height");
    };
  }, [preferences === null]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (settingsOpen && !dialog.open) {
      setDraft(preferences || NO_OPTIONAL);
      dialog.showModal();
    } else if (!settingsOpen && dialog.open) {
      dialog.close();
    }
  }, [settingsOpen, preferences]);

  return (
    <>
      {preferences === null && (
        <section className="consent-banner" ref={bannerRef} aria-label="Preferências de cookies e privacidade">
          <div className="consent-banner-inner">
            <div className="consent-banner-copy">
              <strong>Cookies e privacidade</strong>
              <p>
                Guardamos sua escolha neste navegador. Imagens e fontes externas só são carregadas com sua permissão.{" "}
                <a href="/politica-de-cookies">Saiba mais</a>
              </p>
            </div>
            <div className="consent-actions">
              <button type="button" className="consent-button" onClick={() => savePreferences(ALL_OPTIONAL)}>Aceitar todos</button>
              <button type="button" className="consent-button" onClick={() => savePreferences(NO_OPTIONAL)}>Rejeitar cookies não essenciais</button>
              <button type="button" className="consent-button consent-button-text" onClick={openSettings}>Personalizar preferências</button>
            </div>
          </div>
        </section>
      )}
      <dialog
        ref={dialogRef}
        className="consent-dialog"
        aria-labelledby="consent-dialog-title"
        onCancel={closeSettings}
        onClose={closeSettings}
        onClick={(event) => { if (event.target === event.currentTarget) closeSettings(); }}
      >
        <div className="consent-dialog-content">
          <div className="consent-dialog-header">
            <div>
              <p className="legal-kicker">Privacidade</p>
              <h2 id="consent-dialog-title">Suas preferências</h2>
            </div>
            <button type="button" className="consent-close" onClick={closeSettings} aria-label="Fechar preferências">×</button>
          </div>
          <p>Escolha quais recursos externos podem ser carregados. Você pode mudar sua escolha a qualquer momento no rodapé.</p>
          <div className="consent-option">
            <div><strong>Preferência essencial</strong><span>Armazena sua escolha neste navegador.</span></div>
            <span className="consent-always">Sempre ativa</span>
          </div>
          <label className="consent-option">
            <span><strong>Imagens externas</strong><span>Fotos fornecidas pelo Unsplash. Sem permissão, exibimos ilustrações locais.</span></span>
            <input type="checkbox" checked={draft.images} onChange={(event) => setDraft({ ...draft, images: event.target.checked })} />
          </label>
          <label className="consent-option">
            <span><strong>Fontes externas</strong><span>Tipografia fornecida pelo Google Fonts. Sem permissão, usamos fontes do dispositivo.</span></span>
            <input type="checkbox" checked={draft.fonts} onChange={(event) => setDraft({ ...draft, fonts: event.target.checked })} />
          </label>
          {!persisted && <p className="consent-note">O navegador não permitiu guardar a escolha. Ela vale apenas nesta página.</p>}
          <div className="consent-dialog-actions">
            <button type="button" className="consent-button" onClick={() => savePreferences(NO_OPTIONAL)}>Rejeitar não essenciais</button>
            <button type="button" className="consent-button consent-button-primary" onClick={() => savePreferences(draft)}>Salvar preferências</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
