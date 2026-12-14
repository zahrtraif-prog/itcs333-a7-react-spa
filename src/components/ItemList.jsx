export default function ItemList({ items, onSelect }) {
  if (items.length === 0) {
    return <p>No items available.</p>;
  }

  return (
    <ul className="item-list" aria-label="Items">
      {items.map((item) => (
        <li key={item.id}>
          <button className="item-button" type="button" onClick={() => onSelect(item)}>
            {item.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
