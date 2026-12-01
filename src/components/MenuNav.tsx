import type { ChangeEvent } from "react";
import { menuCategories, menuSection } from "../content";
import { useActiveSection } from "../hooks/useActiveSection";

const menuIds: readonly string[] = menuCategories.map(
  (category) => `menu-${category.id}`,
);

export function MenuNav() {
  const active = useActiveSection(menuIds, "menu-coffee");

  const jumpTo = (event: ChangeEvent<HTMLSelectElement>) => {
    const id = event.target.value;
    const target = document.getElementById(id);
    if (!target) return;

    target.scrollIntoView({ block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav className="menu-nav" aria-label={menuSection.navLabel}>
      <div className="shell">
        <div className="menu-nav__bar">
          <span className="menu-nav__bar-label" aria-hidden="true">
            {menuSection.jumpLabel}
          </span>
          <span className="menu-nav__select-wrap">
            <select
              className="menu-nav__select"
              value={active}
              onChange={jumpTo}
              aria-label={menuSection.navLabel}
            >
              {menuCategories.map((category) => (
                <option key={category.id} value={`menu-${category.id}`}>
                  {category.name}
                </option>
              ))}
            </select>
            <span className="menu-nav__chevron" aria-hidden="true" />
          </span>
        </div>

        <ol className="menu-nav__list">
          {menuCategories.map((category) => {
            const isActive = active === `menu-${category.id}`;
            return (
              <li key={category.id}>
                <a
                  className={`menu-nav__link${isActive ? " is-active" : ""}`}
                  href={`#menu-${category.id}`}
                  aria-current={isActive ? "location" : undefined}
                >
                  <span className="menu-nav__index" aria-hidden="true">
                    {category.index}
                  </span>
                  <span>{category.name}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
