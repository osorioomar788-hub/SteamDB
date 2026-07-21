const API_URL = 'http://localhost:3000/games';

// options: { search, genre, minPrice, maxPrice, sortBy, order, page, limit }
// Devuelve { data, total, page, limit, totalPages }
export async function getGames(options = {}) {
  const params = new URLSearchParams();
  Object.entries(options).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.append(key, value);
    }
  });
  const res = await fetch(`${API_URL}?${params.toString()}`);
  if (!res.ok) throw new Error('Error al obtener los juegos');
  return res.json();
}

export async function getPriceHistory(id) {
  const res = await fetch(`${API_URL}/${id}/price-history`);
  if (!res.ok) throw new Error('Error al obtener el historial de precios');
  return res.json();
}

export async function getGame(id) {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error('Juego no encontrado');
  return res.json();
}

export async function createGame(data) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Error al crear el juego');
  return res.json();
}

// Actualización parcial (PATCH)
export async function updateGame(id, data) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Error al actualizar el juego');
  return res.json();
}

// Reemplazo completo del registro (PUT)
export async function replaceGame(id, data) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Error al reemplazar el juego');
  return res.json();
}

export async function deleteGame(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Error al eliminar el juego');
  return res.json();
}
