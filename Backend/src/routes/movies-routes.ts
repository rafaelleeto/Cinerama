import { Router } from "express";
import { getPopularMovies } from "../services/tmdb-service.js";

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


export default router;
