/*
  Student Name: Hoang Yen Nguyen
  Date: November 29, 2026

  Program: MovieCard child for the IMR movie portal.
  This component shows one movie: title, list of actors, and release year.
  It does not talk to Supabase. Edit and Delete only call the parent.
  Guests see the text only. Admins also see the two action buttons.
  MovieList creates one of these cards for every movie in the array.

  Input: one movie, isAdmin, onEdit, and onDelete from MovieList.
  Processing: render the three fields. If isAdmin is true, show Edit and
  Delete buttons that call onEdit(movie) and onDelete(movie.id).
  Output: one movie card on the list page.

*/

import type { Movie } from "@/lib/types";
type MovieCardProps = {
  movie: Movie;
  isAdmin: boolean;
  onEdit: (movie: Movie) => void;
  onDelete: (id: number) => void;
};

export default function MovieCard(_props: MovieCardProps) {
  // PART 1 — title, actors, and release year
  // PART 2 — admin Edit and Delete buttons
  return <p>TODO .</p>;
}
