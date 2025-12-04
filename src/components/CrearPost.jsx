// En ./src/components/CrearPost.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const CrearPost = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState(null);
  const navigate = useNavigate();

  // Usar tu endpoint de JSON Server aquí (ej: 'http://localhost:3000/posts')
  const API_URL = 'https://jsonplaceholder.typicode.com/posts'; 

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🛑 VALIDACIÓN
    if (!title.trim() || !body.trim()) {
      setMensaje({ type: 'error', text: 'El título y el contenido no pueden estar vacíos.' });
      return;
    }

    setCargando(true);
    setMensaje(null);

    try {
      const nuevoPost = {
        title: title.trim(),
        body: body.trim(),
        userId: 1, 
      };

      const respuesta = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoPost),
      });

      if (!respuesta.ok) {
        throw new Error(`Error al crear el post: ${respuesta.status}`);
      }

      const postCreado = await respuesta.json();

      // 🛑 LIMPIAR CAMPOS
      setTitle('');
      setBody('');
      
      // 🛑 MENSAJE Y REDIRECCIÓN
      setMensaje({ type: 'success', text: `Post creado con éxito (ID: ${postCreado.id}). Redirigiendo...` });
      
      setTimeout(() => {
        navigate('/');
      }, 2000);

    } catch (err) {
      setMensaje({ type: 'error', text: err.message });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ color: 'white' }}>➕ Crear Nuevo Post</h2>
      
      {/* 🛑 LINK DE REGRESO */}
      <Link to="/" style={linkStyle}>
        ← Volver al Listado de Posts
      </Link>
      
      {/* Mensajes de estado */}
      {mensaje && (
        <div style={mensaje.type === 'success' ? successStyle : errorStyle}>
          {mensaje.text}
        </div>
      )}

      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          type="text"
          placeholder="Título del Post"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={cargando}
          style={inputStyle}
        />
        <textarea
          placeholder="Contenido del Post"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          disabled={cargando}
          rows="6"
          style={inputStyle}
        />
        <button 
          type="submit" 
          disabled={cargando} 
          style={buttonSubmitStyle}
        >
          {cargando ? 'Enviando...' : 'Crear Post'}
        </button>
      </form>
    </div>
  );
};

// --- Estilos ---
const containerStyle = {
    maxWidth: '600px', margin: 'auto', padding: '20px', 
    background: '#2e2e2e', borderRadius: '8px'
};
const linkStyle = {
    color: '#007bff', textDecoration: 'none', marginBottom: '20px', display: 'inline-block'
};
const formStyle = {
    display: 'flex', flexDirection: 'column', gap: '15px'
};
const inputStyle = {
    padding: '10px', borderRadius: '4px', border: '1px solid #555', 
    backgroundColor: '#333', color: 'white'
};
const buttonSubmitStyle = {
    padding: '12px', background: '#007bff', color: 'white', border: 'none', 
    borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold'
};
const successStyle = {
    padding: '10px', marginBottom: '15px', borderRadius: '4px', 
    color: '#c3e6cb', backgroundColor: '#155724', border: '1px solid #155724'
};
const errorStyle = {
    padding: '10px', marginBottom: '15px', borderRadius: '4px', 
    color: '#f8d7da', backgroundColor: '#721c24', border: '1px solid #721c24'
};


export default CrearPost;