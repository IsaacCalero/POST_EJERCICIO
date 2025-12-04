// En ./src/components/ListaPosts.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom'; 
import usePosts from '../hooks/usePosts'; 

const ListaPosts = () => {
  const [busqueda, setBusqueda] = useState('');
  const [paginaActual, setPaginaActual] = useState(1); 
  const LIMIT_PER_PAGE = 10;
  
  const { posts, cargando, error, limit, TOTAL_POSTS } = usePosts(paginaActual, LIMIT_PER_PAGE); 
  
  const totalPaginas = Math.ceil(TOTAL_POSTS / limit);

  // El filtrado solo funciona sobre los 10 posts cargados actualmente
  const postsFiltrados = posts ? posts.filter(post =>
    post.title.toLowerCase().includes(busqueda.toLowerCase()) ||
    post.body.toLowerCase().includes(busqueda.toLowerCase())
  ) : [];

  const mostrarPaginacion = busqueda === '';

  // --- Renderizado Condicional ---
  
  if (error) {
    return <div style={{ color: 'red', textAlign: 'center', padding: '20px' }}>❌ Error: **{error}**</div>;
  }

  if (cargando) {
    // Skeleton Loader
    return (
      <>
        <h2 style={{color:'white'}}>Cargando Posts...</h2>
        <div style={gridStyle}>
          {[...Array(limit)].map((_, i) => (
            <div key={i} style={{ ...postCardStyle, opacity: 0.5 }}>
              <div style={{ background: '#555', height: '20px', marginBottom: '10px' }}></div>
              <div style={{ background: '#555', height: '60px' }}></div>
            </div>
          ))}
        </div>
      </>
    );
  }

  return (
    <div>
      <h2 style={{color:'white'}}>📰 Lista de Posts</h2>
      
      {/* Input de Búsqueda */}
      <input
        type="text"
        placeholder="🔍 Buscar posts..."
        value={busqueda}
        onChange={(e) => {setBusqueda(e.target.value); setPaginaActual(1);}}
        style={inputStyle}
      />

      {/* Grid de Posts */}
      <div style={gridStyle}>
        {postsFiltrados.map(post => (
          <Link 
            to={`/post/${post.id}`} 
            key={post.id} 
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div style={postCardStyle}>
              <h3 style={{ margin: '0 0 10px 0', color: '#007bff' }}>{post.title}</h3>
              <p style={{ margin: 0, color: '#ccc' }}>{post.body.substring(0, 100)}...</p>
            </div>
          </Link>
        ))}
      </div>
      
      {postsFiltrados.length === 0 && <p style={{ textAlign: 'center', color:'white' }}>No se encontraron posts.</p>}

      {/* Botones de Paginación */}
      {mostrarPaginacion && (
        <div style={paginationStyle}>
          <button
            onClick={() => setPaginaActual(p => p - 1)}
            disabled={paginaActual === 1 || cargando}
            style={buttonPagStyle}
          >
            ← Anterior
          </button>
          
          <span style={{ color: 'white' }}>Página **{paginaActual}** de **{totalPaginas}**</span>
          
          <button
            onClick={() => setPaginaActual(p => p + 1)}
            disabled={paginaActual === totalPaginas || cargando}
            style={buttonPagStyle}
          >
            Siguiente →
          </button>
        </div>
      )}
    </div>
  );
};

// --- Estilos ---
const gridStyle = {
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
    gap: '20px'
};
const postCardStyle = {
    padding: '15px', 
    border: '1px solid #444', 
    borderRadius: '8px', 
    cursor: 'pointer', 
    transition: 'transform 0.2s',
    backgroundColor: '#2e2e2e'
};
const inputStyle = {
    width: '100%', padding: '1rem', fontSize: '1rem', border: '2px solid #444', 
    borderRadius: '8px', marginBottom: '1rem', backgroundColor: '#333', color: 'white'
};
const paginationStyle = {
    display: 'flex', justifyContent: 'center', alignItems: 'center', 
    marginTop: '20px', gap: '10px'
};
const buttonPagStyle = {
    padding: '8px 15px', cursor: 'pointer', background: '#007bff', 
    color: 'white', border: 'none', borderRadius: '4px'
};


export default ListaPosts;