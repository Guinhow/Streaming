const API_URL = 'http://localhost:3000';

export async function fetchVideos(filters = {}) {
  const params = new URLSearchParams(filters);
  const res = await fetch(`${API_URL}/videos?${params}`);
  return res.json();
}

export async function fetchCategories() {
  const res = await fetch(`${API_URL}/categories`);
  return res.json();
}

export async function loginUser({ email, password }) {
  const res = await fetch(`/users`);
  const users = await res.json();
  return users.find(u => u.email === email && u.password === password) || {};
}

export async function registerUser(data) {
  const res = await fetch(`/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}
export async function getVideoById(id) {
  const res = await fetch(`http://localhost:3000/videos/${id}`);
  if (!res.ok) throw new Error("Erro ao buscar vídeo");
  return res.json();
}