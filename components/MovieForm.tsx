/*
  Student Name: Iris Dunbar
  Date: November 29, 2026

  Program: MovieForm child for the IMR movie portal.
  This component collects title, list of actors, and release year.
  It does not load the movie list and it does not call Supabase.
  When editingMovie is null the form is for adding a movie on /add.
  When editingMovie is an object the form is for editing that movie.
  The parent validates and writes the row after onSubmit is called.

  Input: editingMovie, a parent error string, onSubmit(title, actors,
  releaseYear), and an optional onCancel used only while editing.
  Processing: keep three inputs, then send the values to the parent.
  Show the parent error if Supabase rejects the save.
  Output: the add/edit form UI.
*/

"use client";

import type { Movie } from "@/lib/types";

type MovieFormProps = {
  editingMovie: Movie | null;
  error: string;
  onSubmit: (
    title: string,
    actors: string,
    releaseYear: string
  ) => void | Promise<boolean | void>;
  onCancel?: () => void;
};

export default function MovieForm(_props: MovieFormProps) {
  // PART 1 — form state for title, actors, and release year
  // PART 2 — submit: call onSubmit with the three values
  // PART 3 — cancel edit when onCancel is provided
  return <p>TODO .</p>;
}
