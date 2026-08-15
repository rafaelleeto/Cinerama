const API_KEY = process.env.TMDB_API_KEY;

export async function getPopularMovies(): Promise<any> {

    try {
  const response = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`);

  if (!response.ok) {
    throw new Error(`TMDb respondeu com erro: ${response.status}`);
  }

  const data = await response.json();
  return data;
} catch (error) {
  console.error("Erro ao buscar filmes populares:", error);
  throw error;
}
  
}

