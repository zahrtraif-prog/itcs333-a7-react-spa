export default function ItemDetail({ item, onBack }) {
  if (!item) {
    return null;
  }

  return (
    <section className="detail" aria-label={`${item.name} details`}>
      <button type="button" onClick={onBack}>Back to items</button>
      <h2>{item.name}</h2>
      <p>Price: ${Number(item.price).toFixed(2)}</p>
    </section>
  );
}
