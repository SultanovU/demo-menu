import menu from "../../data/menu";
import cafe from "../../data/cafe";
import MenuCard from "../MenuCard/MenuCard";
import "./MenuGrid.css";

function MenuGrid({ categories, t }) {
  return (
    <div className="menu-sections" aria-label={t.menuAria}>
      {categories.map(({ id, name, source }) => {
        const items = menu.filter(item => item.category === source);
        if (!items.length) return null;
        return (
          <section className="menu-section" key={id} id={"category-" + id} data-menu-section={id} aria-labelledby={"heading-" + id}>
            <h2 className="menu-section__heading" id={"heading-" + id}>{name}</h2>
            <div className="menu-grid">
              {items.map(item => <MenuCard key={item.id} item={item} telegram={cafe.telegram} currency={cafe.currency} t={t} />)}
            </div>
          </section>
        );
      })}
    </div>
  );
}
export default MenuGrid;
