import { createContext, useContext, useEffect, useState } from "react";

const ConsentContext = createContext(null);
export const CONSENT_KEY = "vdc-privacy-preferences";
const VERSION = 1;
export const NO_OPTIONAL = Object.freeze({ images: false, fonts: false });
export const ALL_OPTIONAL = Object.freeze({ images: true, fonts: true });
const FONT_URL = "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@400;500;600&display=swap";

export function parsePreferences(value) {
  try {
    const parsed = JSON.parse(value);
    if (parsed?.version !== VERSION || typeof parsed.images !== "boolean" || typeof parsed.fonts !== "boolean") return null;
    return { images: parsed.images, fonts: parsed.fonts };
  } catch {
    return null;
  }
}

function readPreferences() {
  try {
    return parsePreferences(window.localStorage.getItem(CONSENT_KEY));
  } catch {
    return null;
  }
}

export function ConsentProvider({ children }) {
  const [preferences, setPreferences] = useState(readPreferences);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [persisted, setPersisted] = useState(true);

  function savePreferences(next) {
    const choice = { images: next.images === true, fonts: next.fonts === true };
    setPreferences(choice);
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ version: VERSION, ...choice }));
      setPersisted(true);
    } catch {
      setPersisted(false);
    }
    setSettingsOpen(false);
  }

  useEffect(() => {
    function sync(event) {
      if (event.key === CONSENT_KEY || event.key === null) setPreferences(readPreferences());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!preferences?.fonts) return undefined;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONT_URL;
    link.referrerPolicy = "no-referrer";
    document.head.appendChild(link);
    return () => link.remove();
  }, [preferences?.fonts]);

  const value = {
    preferences,
    persisted,
    savePreferences,
    settingsOpen,
    openSettings: () => setSettingsOpen(true),
    closeSettings: () => setSettingsOpen(false),
  };
  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent() {
  const context = useContext(ConsentContext);
  if (!context) throw new Error("useConsent precisa de ConsentProvider");
  return context;
}
