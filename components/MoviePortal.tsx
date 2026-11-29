/*
  Student Name: Minyan Liu
  Student ID: 000973198
  Date: November 29, 2026

  Program: IMR MoviePortal parent component.
  This client component is the movies list page. It loads every movie from
  the Supabase movies table and shows title, actors, and release year.
  Guests can only browse. After an admin logs in on /login, this page can
  edit or delete a movie. Adding a movie is a separate page at /add.
  Child components receive data and callbacks; they do not talk to Supabase.

  Input: none from page.tsx. Movie rows come from Supabase. The auth session
  comes from supabase.auth. MovieForm sends title, actors, and release year.
  Processing: select loads the list. getSession and onAuthStateChange set
  isAdmin. validateMovie checks an edit before update. Delete asks for confirm.
  Output: error and success messages, a log-out bar for admins, MovieForm
  while editing, and MovieList for every movie in the database.
*/

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Movie } from "@/lib/types";
import { validateMovie } from "@/lib/validateMovie";
import MovieForm from "./MovieForm";
import MovieList from "./MovieList";
import { supabase } from "@/lib/supabase";
import { toMovie, toRowPayload, type MovieRow } from "@/lib/movieRow";

export default function MoviePortal() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [formError, setFormError] = useState("");
  const [loadError, setLoadError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);

  // PART 1 — load movies from the public.movies table
  async function loadMovies() {
    if (!supabase) {
      return;
    }
    const { data, error } = await supabase
      .from("movies")
      .select("id, title, actors, release_year")
      .order("id");

    if (error) {
      setLoadError(error.message);
      return;
    }
    setLoadError("");
    setMovies((data ?? []).map((row) => toMovie(row as MovieRow)));
  }

  // PART 2 — on first render, load movies and watch the admin session
  useEffect(() => {
    if (!supabase) {
      return;
    }

    loadMovies();

    supabase.auth.getSession().then(({ data }) => {
      setIsAdmin(Boolean(data.session));
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAdmin(Boolean(session));
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  if (!supabase) {
    return (
      <p className="rounded border border-amber-300 bg-amber-50 p-4 text-sm">
        Add NEXT_PUBLIC_SUPABASE_URL and the publishable/anon key to .env.local.
      </p>
    );
  }

  // PART 3 — admin log out
  async function handleLogout() {
    await supabase.auth.signOut();
    setEditingMovie(null);
  }

  // PART 4 — save an edited movie (add is handled on /add)
  async function handleSubmit(title: string, actors: string, releaseYear: string) {
    if (!editingMovie) {
      return false;
    }

    const message = validateMovie(title, actors, releaseYear);
    if (message) {
      setFormError(message);
      return false;
    }
    setFormError("");

    const payload = toRowPayload(title, actors, releaseYear);
    const { error } = await supabase
      .from("movies")
      .update(payload)
      .eq("id", editingMovie.id);

    if (error) {
      setFormError(error.message);
      return false;
    }

    setEditingMovie(null);
    setSuccessMessage("Movie updated.");
    await loadMovies();
    return true;
  }

  // PART 5 — delete one movie after the admin confirms
  async function handleDelete(id: number) {
    const movie = movies.find((item) => item.id === id);
    const title = movie?.title ?? "this movie";
    const ok = window.confirm(`Are you sure you want to Delete "${title}"? This cannot be undone.`);
    if (!ok) {
      return;
    }

    const { error } = await supabase.from("movies").delete().eq("id", id);
    if (error) {
      setSuccessMessage("");
      setFormError(error.message);
      return;
    }
    if (editingMovie?.id === id) {
      setEditingMovie(null);
    }
    setFormError("");
    setSuccessMessage(`Deleted "${title}".`);
    await loadMovies();
  }

  // PART 6 — render messages, admin bar, edit form, and the list
  return (
    <div className="space-y-6">
      {loadError && (
        <p className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-800">
          Could not load movies from Supabase: {loadError}
        </p>
      )}
      {successMessage && (
        <p className="rounded border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-800">
          {successMessage}
        </p>
      )}

      {isAdmin && (
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
          <p>Admin can add, edit, and delete movies.</p>
          <div className="flex items-center gap-2">
            <Link
              href="/add"
              className="rounded bg-emerald-700 px-3 py-1 text-sm text-white"
            >
              Add movie
            </Link>
            <button
              type="button"
              className="rounded border border-slate-300 px-3 py-1 text-sm text-red-600"
              onClick={handleLogout}
            >
              Log out
            </button>
          </div>
        </div>
      )}

      {editingMovie && (
        <MovieForm
          editingMovie={editingMovie}
          error={formError}
          onSubmit={handleSubmit}
          onCancel={() => {
            setEditingMovie(null);
            setFormError("");
          }}
        />
      )}

      <MovieList
        movies={movies}
        isAdmin={isAdmin}
        onEdit={setEditingMovie}
        onDelete={handleDelete}
      />
    </div>
  );
}
