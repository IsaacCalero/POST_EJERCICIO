// En ./src/hooks/useFetch.js
import { useState, useEffect } from 'react';

const useFetch = (url, dependencies = []) => {
  const [data, setData] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true; 

    const fetchData = async () => {
      setCargando(true);
      setError(null);

      try {
        const respuesta = await fetch(url);
        
        if (!respuesta.ok) {
          throw new Error(`Error HTTP: ${respuesta.status} ${respuesta.statusText}`);
        }

        const datos = await respuesta.json();
        
        if (isMounted) {
          setData(datos);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
        }
      } finally {
        if (isMounted) {
          setCargando(false);
        }
      }
    };

    if (url) {
      fetchData();
    } else {
      setCargando(false);
    }

    return () => {
      isMounted = false;
    };
  }, [url, ...dependencies]);

  return { data, cargando, error };
};

export default useFetch;