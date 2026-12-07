/*
  Student Name: Iris Dunbar
  Date: November 29, 2026

  Program: IMR add-movie page at /add.
  This server page has no id in the URL, so it is add mode. It passes
  movieId={null} down to AddMovieScreen. The form child writes a new row.

  Input: none from the URL.
  Processing: render AddMovieScreen in add mode.
  Output: the add-movie screen.
*/

import AddMovieScreen from "@/components/AddMovieScreen";

export default function AddMoviePage() {
  return <AddMovieScreen movieId={null} />;
}
