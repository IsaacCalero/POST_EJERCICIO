// En ./src/hooks/usePosts.js
import useFetch from './useFetch';

const usePosts = (page = 1, limit = 10) => {
  // Construcción de la URL con paginación
  const url = `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`; 
  
  // Asumimos 100 posts totales para calcular la paginación
  const TOTAL_POSTS = 100;
  
  // Usamos useFetch, pasando page y limit como dependencias
  const { data: posts, cargando, error } = useFetch(url, [page, limit]); 

  return { posts, cargando, error, limit, TOTAL_POSTS };
};

export default usePosts;