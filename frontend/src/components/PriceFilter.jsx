export default function PriceFilter({ minPrice, maxPrice, onChange }) {
  return (
    <div className="price-filter">
      <input
        type="number"
        min="0"
        placeholder="Precio mín."
        value={minPrice}
        onChange={(e) => onChange({ minPrice: e.target.value, maxPrice })}
        className="price-input"
      />
      <span>—</span>
      <input
        type="number"
        min="0"
        placeholder="Precio máx."
        value={maxPrice}
        onChange={(e) => onChange({ minPrice, maxPrice: e.target.value })}
        className="price-input"
      />
    </div>
  );
}
