// En ./src/hooks/usePostDetail.js
import { useState, useEffect } from 'react';
import useFetch from './useFetch';

const usePostDetail = (postId) => {
  const postUrl = postId ? `https://jsonplaceholder.typicode.com/posts/${postId}` : null;
  
  // 1. Obtener el post usando useFetch
  const { data: post, cargando: cargandoPost, error: errorPost } = useFetch(postUrl, [postId]);

  const [usuario, setUsuario] = useState(null);
  const [cargandoUsuario, setCargandoUsuario] = useState(false);
  const [errorUsuario, setErrorUsuario] = useState(null);

  // 2. Obtener el usuario, dependiendo del post
  useEffect(() => {
    if (post && post.userId) {
      setCargandoUsuario(true);
      setErrorUsuario(null);

      const fetchUser = async () => {
        try {
          const userUrl = `https://jsonplaceholder.typicode.com/users/${post.userId}`;
          const respuesta = await fetch(userUrl);

          if (!respuesta.ok) {
            throw new Error(`Error al cargar el usuario: ${respuesta.status}`);
          }

          const userData = await respuesta.json();
          setUsuario(userData);
        } catch (err) {
          setErrorUsuario(err.message);
        } finally {
          setCargandoUsuario(false);
        }
      };

      fetchUser();
    } else if (post === null && postUrl) {
      // Si el post falló o fue null, limpiamos el usuario
      setUsuario(null);
    }
  }, [post, postUrl]);

  // Combinar estados de carga y error
  const cargando = cargandoPost || cargandoUsuario;
  const error = errorPost || errorUsuario;

  return { post, usuario, cargando, error };
};

export default usePostDetail;