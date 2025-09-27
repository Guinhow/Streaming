import React from 'react';
import '../styles/Navbar.css';

export default function Navbar({ categories, onLogout, onSearch, onFilter }) {
  return (
    <nav className="navbar">
      <div className="logo">Vagner's Streaming App</div>
      
      <input
        type="text"
        placeholder="Buscar vídeo..."
        onChange={e => onSearch(e.target.value)}
        className="search-input"
      />

      <select onChange={e => onFilter(e.target.value)} className="category-select">
        <option value="all">Todas Categorias</option>
        {categories.map(cat => (
          <option key={cat.id} value={cat.name}>{cat.name}</option>
        ))}
      </select>

      <div className="user-actions">
        <button onClick={onLogout}>Logout</button>
        <button onClick={() => alert('Configurações do usuário')}>Configurações</button>
      </div>
    </nav>
  );
}
