import { useEffect, useRef } from "react";
import "./CategoryTabs.css";

function CategoryTabs({ categories, activeCategory, onCategoryChange, t }) {
  const strip = useRef(null);
  useEffect(() => {
    const container = strip.current;
    const active = container?.querySelector('[aria-current="location"]');
    if (!active) return;
    const left = active.offsetLeft - container.offsetLeft;
    if (left < container.scrollLeft) container.scrollTo({ left: Math.max(0, left - 8), behavior: "smooth" });
    else if (left + active.offsetWidth > container.scrollLeft + container.clientWidth)
      container.scrollTo({ left: left + active.offsetWidth - container.clientWidth + 8, behavior: "smooth" });
  }, [activeCategory]);

  return (
    <nav className="category-tabs" aria-label={t.categoriesAria} ref={strip}>
      {[{ id: "all", name: "Все блюда" }, ...categories].map(({ id, name }) => (
        <button key={id} type="button"
          className={`category-tabs__button ${activeCategory === id ? "category-tabs__button--active" : ""}`}
          aria-current={activeCategory === id ? "location" : undefined}
          onClick={() => onCategoryChange(id)}>{name}</button>
      ))}
    </nav>
  );
}
export default CategoryTabs;
