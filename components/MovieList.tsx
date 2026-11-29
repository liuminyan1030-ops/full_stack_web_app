/*
  Student Name: Hoang Yen Nguyen
  Date: November 29, 2026

  Program: MovieList child for the IMR movie portal.
  This component receives the full movie array from MoviePortal.
  It does not fetch from Supabase. It maps each movie to one MovieCard.
  If the array is empty it should tell the guest there are no movies yet.
  Edit and delete stay in the parent; this file only passes the callbacks.

  Input: movies, isAdmin, onEdit, and onDelete from MoviePortal.
  Processing: if there are no movies, show an empty message; otherwise
  loop through movies and render a MovieCard for each one.
  Output: the list of movie cards on the home page.
*/

import type { Movie } from "@/lib/types";

type MovieListProps = {
  movies: Movie[];
  isAdmin: boolean;
  onEdit: (movie: Movie) => void;
  onDelete: (id: number) => void;
};

export default function MovieList(_props: MovieListProps) {
  // PART 1 — empty list message when movies.length is 0
  // PART 2 — map movies to MovieCard and pass isAdmin, onEdit, onDelete
  return <p>TODO </p>;
}
