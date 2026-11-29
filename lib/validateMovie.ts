/*
  Student Name: Iris Dunbar
  Date: November 29, 2026

  Program: Validate a movie before it is saved to Supabase.
  This helper is used by /add for insert and by MoviePortal for update.
  Title and actors must not be blank. The year must be a whole number
  between 1888 and the current calendar year. An empty string means valid.

  Input: title, actors, and releaseYear as strings from the form.
  Processing: trim the text fields, convert the year with Number, and
  reject values outside 1888 through this year.
  Output: an error message string, or "" when the movie may be saved.
*/


export const validateMovie = (
  title: string,
  actors: string,
  releaseYear: string
): string => {
  if (!title.trim()) {
    return "Title is required.";
  }
  if (!actors.trim()) {
    return "List of actors is required.";
  }
  const year = Number(releaseYear);
  const thisYear = new Date().getFullYear();
  if (!Number.isInteger(year) || year < 1888 || year > thisYear) {
    return `Release year must be a number between 1888 and ${thisYear}.`;
  }
  return "";
};
