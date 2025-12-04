// En ./src/components/DetallePost.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom'; 
import usePostDetail from '../hooks/usePostDetail'; 

const DetallePost = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { post, usuario, cargando, error } = usePostDetail(id);

  // --- Renderizado Condicional ---

  if (cargando) {
    return <div style={{ textAlign: 'center', padding: '20px', color: 'white' }}>⏳ Cargando detalles del post...</div>;
  }

  if (error) {
    return <div style={{ color: 'red', textAlign: 'center', padding: '20px' }}>❌ Error: **{error}**</div>;
  }

  if (!post || !usuario) {
      return <div style={{ textAlign: 'center', padding: '20px', color: 'white' }}>Post o autor no disponible.</div>;
  }

  return (
    <div style={containerStyle}>
      
      <button 
        onClick={() => navigate('/')}
        style={buttonStyle}
      >
        ← Volver a la lista
      </button>

      {/* Contenido del Post (Colores claros para fondo oscuro) */}
      <h1 style={{ color: 'white' }}>{post.title}</h1> 
      <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6', color: '#E0E0E0' }}>{post.body}</p>
      
      <hr style={{ borderColor: '#555' }} />

      {/* Información del Autor (Fondo claro, Texto oscuro) */}
      <div style={authorBoxStyle}>
        <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>👤 Autor</h3>
        <p style={{ margin: 0, color: '#333' }}>
          **Nombre:** {usuario.name}
          <br />
          **Nombre de usuario:** @{usuario.username}
          <br />
          **Email:** {usuario.email}
        </p>
      </div>
    </div>
  );
};

// --- Estilos ---
const containerStyle = {
    maxWidth: '800px', margin: 'auto', padding: '20px', 
    border: '1px solid #444', borderRadius: '8px', backgroundColor: '#2e2e2e'
};
const buttonStyle = {
    padding: '10px 15px', background: '#007bff', color: 'white', border: 'none', 
    borderRadius: '4px', cursor: 'pointer', marginBottom: '20px', fontWeight: 'bold'
};
const authorBoxStyle = {
    background: 'white', padding: '15px', borderRadius: '6px', 
    borderLeft: '5px solid #007bff'
};

export default DetallePost;