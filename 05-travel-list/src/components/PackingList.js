import { useState } from "react";
import  Item  from "./Item";

export default function PackingList({ items, onDeleteItem, onToggleItem, onClearListItems }) {
  const [sortby, setSortby] = useState("input");
  let sortedItems;
  if (sortby === "input") sortedItems = items;
  if (sortby === "description")
    sortedItems = items.slice().sort((a, b) => a.description.localeCompare(b.description));
  if (sortby === "packed")
    sortedItems = items.slice().sort((a, b) => a.packed.localeCompare(b.packed));
  return (
    <div className="list">
      <ul>
        {sortedItems.map((item) => <Item item={item}
          key={item.id}
          onDeleteItem={onDeleteItem}
          onToggleItem={onToggleItem} />
        )}
      </ul>
      <div className="actions">
        <select value={sortby} onChange={(e) => setSortby(e.target.value)}>
          <option value="input">Sort by input orders</option>
          <option value="description">Sort by description</option>
          <option value="packed">Sort by packed list</option>
        </select>
        <button onClick={onClearListItems}>clear List</button>
      </div>
    </div>
  );
}
