import React from "react";
import { useEffect, useState } from "react";
import { fetchTrendingMovies } from "../services/movieApi";
import MovieCard from "../components/MovieCard";
import { searchMovies } from "../services/movieApi";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    setLoading(true);
    const data = await fetchTrendingMovies();

    setMovies(data);
    setLoading(false);
  };

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!searchQuery) return;
    const data = await searchMovies(searchQuery);
    setMovies(data);
  };
  return (
    <div>
      <h1>Trending Movies</h1>

      <div className="search-container">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>

      {loading ? (
        <p>Loading movies...</p>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
