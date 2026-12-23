import { useEffect, useRef, useState } from "react";
import Header from "../components/Header/Header";
import CategoryTabs from "../components/CategoryTabs/CategoryTabs";
import MenuGrid from "../components/MenuGrid/MenuGrid";
import AppearanceSettings from "../components/AppearanceSettings/AppearanceSettings";
import { categories } from "../data/categories";
import translations from "../data/translations";
import { getFont } from "../data/fonts";

const defaultTheme = {
  page: "#191719", accent: "#b63e4d", text: "#f5ece7", muted: "#c2b6b1",
  surface: "#262325", border: "#44383c", borderWidth: 1, headerStyle: "soft",
  font: '"Inter", "Segoe UI", Arial, sans-serif', radius: 20, imageHeight: 190,
  fontChoice: "inter", fontSize: 16, venueType: "restaurant", colorTheme: "black", menuStyle: "cozy",
};

function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [theme, setTheme] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("menu-appearance") || "null");
      if (!saved || !["white", "black"].includes(saved.colorTheme)) return defaultTheme;
      return { ...defaultTheme, ...saved, font: getFont(saved.fontChoice).family };
    } catch {
      return defaultTheme;
    }
  });
  const navigation = useRef(null);
  const pendingScroll = useRef(null);
  const t = translations;

  useEffect(() => {
    document.documentElement.style.backgroundColor = theme.page;
    document.body.style.backgroundColor = theme.page;
  }, [theme]);

  useEffect(() => {
    let frame = 0;
    let timer;
    const update = () => {
      frame = 0;
      const navHeight = navigation.current?.offsetHeight ?? 64;
      const threshold = navHeight + 20;
      const sections = [...document.querySelectorAll("[data-menu-section]")];
      let current = "all";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= threshold) current = section.dataset.menuSection;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 && window.scrollY > 0) {
        current = sections.at(-1)?.dataset.menuSection ?? current;
      }
      if (!pendingScroll.current) setActiveCategory(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        pendingScroll.current = null;
        update();
      }, 160);
    };
    const cancel = () => { pendingScroll.current = null; };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, []);

  function selectCategory(id) {
    setActiveCategory(id);
    const section = id === "all" ? null : document.getElementById("category-" + id);
    const top = section ? window.scrollY + section.getBoundingClientRect().top - (navigation.current?.offsetHeight ?? 64) - 12 : 0;
    pendingScroll.current = id;
    window.scrollTo({ top: Math.max(0, top), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    window.setTimeout(() => { pendingScroll.current = null; }, 1200);
  }

  const themeStyle = {
    "--color-page": theme.page, "--color-accent": theme.accent, "--color-text": theme.text,
    "--color-muted": theme.muted, "--color-accent-text": theme.colorTheme === "black" ? ("color-mix(in srgb, " + theme.accent + " 72%, #fff0e8)") : theme.accent, "--color-surface": theme.surface,
    "--color-surface-raised": theme.surface, "--color-border": theme.border,
    "--card-border-width": `${theme.borderWidth}px`,
    "--color-accent-dark": `color-mix(in srgb, ${theme.accent} 78%, #241812)`,
    "--shadow-card": `0 10px 30px color-mix(in srgb, ${theme.text} 9%, transparent)`,
    "--shadow-card-hover": `0 18px 38px color-mix(in srgb, ${theme.text} 16%, transparent)`,
    "--font-family": theme.font, "--radius-card": `${theme.radius}px`,
    "--radius-control": `${Math.round(theme.radius * 0.7)}px`,
    "--card-image-height": `${theme.imageHeight}px`, "--menu-font-scale": theme.fontSize / 16,
  };

  return (
    <main className="app" style={themeStyle} data-header-style={theme.headerStyle} data-menu-style={theme.menuStyle}>
      <Header venueType={theme.venueType} t={t} />
      <div className="category-navigation" ref={navigation}>
        <CategoryTabs categories={categories} activeCategory={activeCategory} onCategoryChange={selectCategory} t={t} />
      </div>
      <MenuGrid categories={categories} t={t} />
      <AppearanceSettings theme={theme} onThemeChange={setTheme} t={t} />
    </main>
  );
}

export default App;



