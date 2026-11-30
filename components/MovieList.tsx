/*
 * Name: Hoang Yen Nguyen
 * Date: November 29, 2026
 * Program: MovieList component for the IMR movie portal
 * Description: This component receives an array of Movie objects from the
 * parent MoviePortal, along with the admin flag and the edit/delete
 * callbacks. It loops through the array and renders one MovieCard per movie
 * in a responsive grid. If the array is empty, it shows a friendly message
 * instead. It does not talk to the database itself; it only displays data.
 */
"use client";

import type { Movie } from "@/lib/types";
import MovieCard from "./MovieCard";

type MovieListProps = {
  movies: Movie[];
  isAdmin: boolean;
  onEdit: (movie: Movie) => void;
  onDelete: (id: number) => void;
};

export default function MovieList({ movies, isAdmin, onEdit, onDelete }: MovieListProps) {
  // Empty state
  if (movies.length === 0) {
    return <p className="text-gray-500">No movies found.</p>;
  }

  // One card per movie
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isAdmin={isAdmin}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}