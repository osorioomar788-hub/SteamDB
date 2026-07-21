import { useState, useEffect } from 'react';

const emptyGame = { name: '', genre: '', price: '', lowestPrice: '', rating: '', imageUrl: '' };

export default function GameForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyGame);

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name,
        genre: initialData.genre,
        price: initialData.price,
        lowestPrice: initialData.lowestPrice,
        rating: initialData.rating,
        imageUrl: initialData.imageUrl || '',
      });
    } else {
      setForm(emptyGame);
    }
  }, [initialData]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({
      name: form.name,
      genre: form.genre,
      price: parseFloat(form.price),
      lowestPrice: parseFloat(form.lowestPrice),
      rating: parseFloat(form.rating),
      imageUrl: form.imageUrl || undefined,
    });
  }

  return (
    <div className="modal-backdrop">
      <form className="modal" onSubmit={handleSubmit}>
        <h2>{initialData ? 'Editar juego' : 'Nuevo juego'}</h2>

        <label>Nombre</label>
        <input name="name" value={form.name} onChange={handleChange} required />

        <label>Género</label>
        <input name="genre" value={form.genre} onChange={handleChange} required />

        <label>Precio</label>
        <input
          name="price"
          type="number"
          step="0.01"
          min="0"
          value={form.price}
          onChange={handleChange}
          required
        />

        <label>Precio más bajo</label>
        <input
          name="lowestPrice"
          type="number"
          step="0.01"
          min="0"
          value={form.lowestPrice}
          onChange={handleChange}
          required
        />

        <label>Nota (0-10)</label>
        <input
          name="rating"
          type="number"
          step="0.1"
          min="0"
          max="10"
          value={form.rating}
          onChange={handleChange}
          required
        />

        <label>URL de imagen (opcional)</label>
        <input
          name="imageUrl"
          type="url"
          placeholder="https://..."
          value={form.imageUrl}
          onChange={handleChange}
        />

        <div className="modal-actions">
          <button type="submit">Guardar</button>
          <button type="button" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
