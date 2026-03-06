import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="movie-card">
        <img
          src={IMAGE_BASE_URL + movie.poster_path}
          alt={movie.title}
          width="200"
        />
        <h3>{movie.title}</h3>
        <p>{movie.vote_average}</p>
      </div>
    </Link>
  );
};

export default MovieCard;
