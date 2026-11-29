/*
  Student Name: Minyan Liu
  Date: November 29, 2026

  Program: Convert between a Supabase movies row and the page Movie type.
  The table column is release_year. The React pages use releaseYear.
  toMovie maps a selected row onto the page type. toRowPayload builds the
  object used for insert and update. Trimming happens here so the form
  values are stored cleanly. 

  Input: a MovieRow from select, or title, actors, and releaseYear strings
  from MovieForm.
  Processing: copy title and actors, and turn the year string into a number
  named release_year.
  Output: a Movie object for state, or a payload for insert/update.
*/

import type { Movie } from "@/lib/types";

// PART 1 — one row as stored in public.movies
export type MovieRow = {
  id: number;
  title: string;
  actors: string;
  release_year: number;
};

// PART 2 — database row -> page object
export function toMovie(row: MovieRow): Movie {
  return {
    id: row.id,
    title: row.title,
    actors: row.actors,
    releaseYear: row.release_year,
  };
}

// PART 3 — form strings -> insert/update payload
export function toRowPayload(title: string, actors: string, releaseYear: string) {
  return {
    title: title.trim(),
    actors: actors.trim(),
    release_year: Number(releaseYear),
  };
}
