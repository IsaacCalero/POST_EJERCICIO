// En App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ListaPosts from './components/ListaPosts';
import DetallePost from './components/DetallePost';
import CrearPost from './components/CrearPost'; // ⬅️ IMPORTAR NUEVO COMPONENTE
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header>
          <h1> App de Posts</h1>
          <p>Aplicación para visualizar posts y sus detalles</p>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<ListaPosts />} />
            <Route path="/post/:id" element={<DetallePost />} />
            <Route path="/crear" element={<CrearPost />} /> {/* ⬅️ NUEVA RUTA */}
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;