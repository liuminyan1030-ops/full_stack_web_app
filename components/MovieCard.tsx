/*
 * Name: Hoang Yen Nguyen
 * Date: November 29, 2026
 * Program: MovieCard component for the IMR movie portal
 * Description: This component displays one movie as a card. It receives a
 * Movie object (id, title, actors, releaseYear), a flag saying whether the
 * logged-in user is an admin, and edit/delete callback functions as inputs.
 * It shows the title, actors and release year. For admins only, it also
 * renders Edit and Delete buttons. The buttons only call the parent's
 * callbacks; MoviePortal asks for confirmation and updates the database.
 */
"use client";

import Link from "next/link";
import type { Movie } from "@/lib/types";

type MovieCardProps = {
  movie: Movie;
  isAdmin: boolean;
  onEdit: (movie: Movie) => void;
  onDelete: (id: number) => void;
};

export default function MovieCard({ movie, isAdmin, onDelete }: MovieCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Movie details */}
      <h3 className="text-lg font-semibold text-slate-900">{movie.title}</h3>
      <p className="mt-2 text-sm text-slate-600">Actors: {movie.actors}</p>
      <p className="mt-1 text-sm text-slate-600">Release year: {movie.releaseYear}</p>

      {/* Admin-only actions — Edit matches the green Add movie button */}
      {isAdmin && (
        <div className="mt-4 flex gap-2">
          <Link
            href={`/add?id=${movie.id}`}
            className="rounded bg-emerald-700 px-3 py-1 text-sm text-white hover:bg-emerald-800"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDelete(movie.id)}
            className="rounded bg-red-700 px-3 py-1 text-sm text-white hover:bg-red-800"
          >
            Delete
          </button>
        </div>
      )}
    </article>
  );
}