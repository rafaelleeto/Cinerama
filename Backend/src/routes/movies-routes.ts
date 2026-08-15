import { Router } from "express";
import { getPopularMovies, searchMovies } from "../services/tmdb-service.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const movies = await getPopularMovies();
    res.json(movies);
  } catch (error) {
    console.error("Erro ao buscar filmes populares:", error);
    res.status(502).json({ error: "Erro ao buscar filmes populares" });
  }
});     

router.get("/search", async (req, res) => {
  const query = req.query.query;
  if (!query || typeof query !== "string") {
    return res.status(400).json({ error: "Parâmetro de busca inválido" });
  }
  try {
    const movies = await searchMovies(query);
    res.json(movies);
  } catch (error) {
    console.error("Erro ao buscar filmes:", error);
    res.status(502).json({ error: "Erro ao buscar filmes" });
  } 
});



export default router;
