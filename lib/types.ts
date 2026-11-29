/*
  Student Name: Hoang Yen Nguyen
  Date: November 29, 2026

  Program: Movie type used by the IMR React components.
  This file only exports a type. It is not a component and it has no default export.
  

  Input: none at run time. Other files import the Movie shape.
  Processing: describe id, title, actors, and releaseYear for one movie.
  Output: a named Movie type for MoviePortal, MovieList, MovieCard, and MovieForm.
*/

export type Movie = {
  id: number;
  title: string;
  actors: string;
  releaseYear: number;
};
