import { useEffect, useState } from "react";
import "./AppearanceSettings.css";
import { fonts, getFont } from "../../data/fonts";

const styles = ["premium", "luxury", "classic", "minimal", "cozy", "creative"];
const accentByStyle = { premium: "#a8874d", luxury: "#c5a66b", classic: "#79583b", minimal: "#646b67", cozy: "#b63e4d", creative: "#a33b66" };
const palettes = {
  white: { page: "#f7f5f0", surface: "#ffffff", text: "#292822", muted: "#77746c", border: "#e7e3da" },
  black: { page: "#191719", surface: "#262325", text: "#f5ece7", muted: "#c2b6b1", border: "#44383c" },
};
const whiteStyleTones = {
  premium: { page: "#f3f1e9", surface: "#fcfbf7", border: "#e4dece" },
  luxury: { page: "#f0eee9", surface: "#faf9f5", border: "#ded8ca" },
  classic: { page: "#f3eee6", surface: "#fdfbf7", border: "#dfd4c5" },
  minimal: { page: "#f7f7f5", surface: "#ffffff", border: "#e5e7e5" },
  cozy: { page: "#f6eee9", surface: "#fffaf6", border: "#e5d4cd" },
  creative: { page: "#f5f0f5", surface: "#ffffff", border: "#e7dce7" },
};
const radiusByStyle = { premium: 13, luxury: 10, classic: 15, minimal: 9, cozy: 22, creative: 18 };

function AppearanceSettings({ theme, onThemeChange, t }) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState(theme);

  useEffect(() => {
    if (!isOpen) return undefined;
    function closeOnEscape(event) { if (event.key === "Escape") setIsOpen(false); }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  function openSettings() { setDraft(theme); setStep(1); setIsOpen(true); }
  function finish() {
    const colors = { ...palettes[draft.colorTheme], ...(draft.colorTheme === "white" ? whiteStyleTones[draft.menuStyle] : {}) };
    onThemeChange({ ...draft, ...colors, accent: accentByStyle[draft.menuStyle], headerStyle: draft.menuStyle === "luxury" ? "bold" : draft.venueType === "cafe" ? "soft" : "classic", radius: radiusByStyle[draft.menuStyle], font: getFont(draft.fontChoice).family });
    setIsOpen(false);
  }
  function choose(key, value) {
    setDraft((current) => ({ ...current, [key]: value, ...(key === "venueType" ? { menuStyle: value === "cafe" ? "cozy" : "creative" } : {}) }));
  }
  const venueOptions = [
    { id: "restaurant", label: t.restaurant, note: t.restaurantDescription },
    { id: "cafe", label: t.cafe, note: t.cafeDescription },
  ];
  const themeOptions = [
    { id: "black", label: t.blackTheme, note: t.blackThemeDescription },
    { id: "white", label: t.whiteTheme, note: t.whiteThemeDescription },
  ];

  return <>
    <button className="appearance-settings__trigger" type="button" aria-haspopup="dialog" aria-expanded={isOpen} onClick={openSettings}>
      <span className="appearance-settings__icon" aria-hidden="true">✦</span>{t.settingsButton}
    </button>
    {isOpen && <div className="appearance-settings__overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsOpen(false); }}>
      <section className="appearance-settings__dialog" role="dialog" aria-modal="true" aria-labelledby="appearance-title" data-step={step}>
        <header className="appearance-settings__heading">
          <div><p className="appearance-settings__eyebrow">{t.settingsEyebrow} · {step}/4</p><h2 id="appearance-title">{t.settingsTitle}</h2><p className="appearance-settings__subtitle">{step === 1 ? t.chooseVenue : step === 2 ? t.chooseColorTheme : step === 3 ? t.chooseMenuStyle : t.chooseFont}</p></div>
          <button className="appearance-settings__close" type="button" aria-label={t.closeSettings} onClick={() => setIsOpen(false)}>×</button>
        </header>
        <div className="appearance-settings__progress" aria-hidden="true"><span style={{ width: `${step * 25}%` }} /></div>
        <div className="appearance-settings__body">
          {step === 1 && <fieldset className="appearance-settings__presets">
            <legend>{t.venueType}</legend>
            <div className="appearance-settings__preset-list">
              {venueOptions.map((option) => <button className={`appearance-settings__preset ${draft.venueType === option.id ? "is-selected" : ""}`} key={option.id} type="button" aria-pressed={draft.venueType === option.id} onClick={() => choose("venueType", option.id)}>
                <span className={`appearance-settings__venue-icon appearance-settings__venue-icon--${option.id}`} aria-hidden="true">{option.id === "restaurant" ? "✳" : "☕"}</span><span className="appearance-settings__preset-copy"><strong>{option.label}</strong><small>{option.note}</small></span><span className="appearance-settings__check" aria-hidden="true">✓</span>
              </button>)}
            </div>
          </fieldset>}
          {step === 2 && <fieldset className="appearance-settings__presets">
            <legend>{t.colorTheme}</legend>
            <div className="appearance-settings__preset-list">
              {themeOptions.map((option) => <button className={`appearance-settings__preset appearance-settings__theme-card ${draft.colorTheme === option.id ? "is-selected" : ""}`} key={option.id} type="button" aria-pressed={draft.colorTheme === option.id} onClick={() => choose("colorTheme", option.id)}>
                <span className={`appearance-settings__theme-preview appearance-settings__theme-preview--${option.id}`}><i /><i /><i /></span><span className="appearance-settings__preset-copy"><strong>{option.label}</strong><small>{option.note}</small></span><span className="appearance-settings__check" aria-hidden="true">✓</span>
              </button>)}
            </div>
          </fieldset>}
          {step === 3 && <fieldset className="appearance-settings__presets">
            <legend>{t.menuStyle}</legend>
            <div className="appearance-settings__preset-list appearance-settings__style-list">
              {styles.map((id) => <button className={`appearance-settings__preset ${draft.menuStyle === id ? "is-selected" : ""}`} key={id} type="button" aria-pressed={draft.menuStyle === id} onClick={() => choose("menuStyle", id)}>
                <span className="appearance-settings__swatch" style={{ background: accentByStyle[id] }} aria-hidden="true"/><span className="appearance-settings__preset-copy"><strong>{t[`style_${id}`]}</strong><small>{t[`style_${id}_description`]}</small></span><span className="appearance-settings__check" aria-hidden="true">✓</span>
              </button>)}
            </div>
          </fieldset>}
          {step === 4 && <fieldset className="appearance-settings__presets">
            <legend>{t.fontLabel}</legend>
            <div className="appearance-settings__preset-list">
              {fonts.map(font => <button key={font.id} type="button"
                className={"appearance-settings__preset " + ((draft.fontChoice ?? "inter") === font.id ? "is-selected" : "")}
                aria-pressed={(draft.fontChoice ?? "inter") === font.id}
                onClick={() => choose("fontChoice", font.id)}>
                <span className="appearance-settings__preset-copy" style={{ fontFamily: font.family }}>
                  <strong>{font.name}</strong><small>{t.fontSample}</small>
                </span>
                <span className="appearance-settings__check" aria-hidden="true">✓</span>
              </button>)}
            </div>
          </fieldset>}
        </div>
        <footer className="appearance-settings__footer">
          {step > 1 ? <button className="appearance-settings__reset" type="button" onClick={() => setStep(step - 1)}>{t.back}</button> : <button className="appearance-settings__reset" type="button" onClick={() => setIsOpen(false)}>{t.cancel}</button>}
          {step < 4 ? <button className="appearance-settings__done" type="button" onClick={() => setStep(step + 1)}>{t.next}</button> : <button className="appearance-settings__done" type="button" onClick={finish}>{t.done}</button>}
        </footer>
      </section>
    </div>}
  </>;
}

export default AppearanceSettings;


