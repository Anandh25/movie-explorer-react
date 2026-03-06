import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchMovieDetails } from "../services/movieAPI";

const MovieDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    loadMovie();
  }, []);

  const loadMovie = async () => {
    const data = await fetchMovieDetails(id);
    setMovie(data);
  };

  if (!movie) return;

  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

  return (
    <div className="movie-details">
      <button onClick={() => navigate("/")} className="btn-back">
        ← Back
      </button>
      <h1 className="movie-title">{movie.title}</h1>

      <div className="movie-details-container">
        <img
          src={IMAGE_BASE_URL + movie.poster_path}
          alt={movie.title}
          width="300"
          className="movie-poster"
        />

        <div className="movie-info">
          <p>
            <b>Rating: </b>
            {movie.vote_average}
          </p>

          <p>
            <b>Release Date: </b>
            {movie.release_date}
          </p>

          <p className="movie-overview">{movie.overview}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
