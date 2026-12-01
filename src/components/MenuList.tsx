import type { MenuItem } from "../content";
import { ui } from "../content";
import { Editable } from "./Editable";

type MenuListProps = {
  items: MenuItem[];
  placeholder?: string;
  tone?: "light" | "dark";
};

export function MenuList({
  items,
  placeholder,
  tone = "light",
}: MenuListProps) {
  return (
    <ul className={`menu-list menu-list--${tone}`}>
      {items.map((item) => (
        <li key={item.name} className="menu-list__row">
          <span className="menu-list__name">{item.name}</span>
          <span className="menu-list__leader" aria-hidden="true" />
          <span className="menu-list__price">
            <span className="visually-hidden">
              {ui.pricePrefix}
              {item.price} {ui.rupees}
            </span>
            <span aria-hidden="true">₹{item.price}</span>
          </span>
        </li>
      ))}

      {items.length === 0 && placeholder ? (
        <li className="menu-list__placeholder">
          <Editable value={placeholder} className="menu-list__placeholder-text" />
        </li>
      ) : null}
    </ul>
  );
}
