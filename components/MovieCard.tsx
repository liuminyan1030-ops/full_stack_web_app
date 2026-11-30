/*
 * Name: Hoang Yen Nguyen
 * Date: November 29, 2026
 * Program: MovieCard component for the IMR movie portal
 * Description: This component displays one movie as a card. It receives a
 * Movie object (id, title, actors, releaseYear), a flag saying whether the
 * logged-in user is an admin, and edit/delete callback functions as inputs.
 * It shows the title, actors and release year. For admins only, it also
 * renders Edit and Delete buttons. Delete asks for confirmation first, then
 * calls the parent's callback so the parent can update the database.
 */
"use client";

import type { Movie } from "@/lib/types";

type MovieCardProps = {
  movie: Movie;
  isAdmin: boolean;
  onEdit: (movie: Movie) => void;
  onDelete: (id: number) => void;
};

export default function MovieCard({ movie, isAdmin, onEdit, onDelete }: MovieCardProps) {
  // Ask for confirmation before deleting, then tell the parent
  const handleDelete = () => {
    if (window.confirm(`Delete "${movie.title}"?`)) {
      onDelete(movie.id);
    }
  };

  return (
    <div className="rounded-lg border border-gray-300 p-4 shadow-sm">
      {/* Movie details */}
      <h3 className="text-lg font-bold">{movie.title}</h3>
      <p className="text-sm text-gray-600">Actors: {movie.actors}</p>
      <p className="text-sm text-gray-600">Release year: {movie.releaseYear}</p>

      {/* Admin-only actions */}
      {isAdmin && (
        <div className="mt-3 flex gap-2">
          <button
            onClick={() => onEdit(movie)}
            className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}