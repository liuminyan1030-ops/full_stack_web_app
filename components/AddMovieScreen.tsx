/*
  Student Name: Iris Dunbar
  Date: November 29, 2026

  Program: Shared add / edit screen for the IMR movie form.
  This client child is used by /add and /add/[id]. The parent page
  passes movieId as a prop. null means add. A string means edit that id.
  Only a signed-in admin can write to the movies table.

  Input: movieId from the page. Title, actors, and release year from MovieForm.
  Processing: getSession sets isAdmin. If movieId exists, select that row.
  validateMovie checks the three fields. Insert or update public.movies.
  Output: a login reminder for guests, or MovieForm for an admin.
*/

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import MovieForm from "@/components/MovieForm";
import type { Movie } from "@/lib/types";
import { supabase } from "@/lib/supabase";
import { validateMovie } from "@/lib/validateMovie";
import { toMovie, toRowPayload, type MovieRow } from "@/lib/movieRow";

type AddMovieScreenProps = {
  movieId: string | null;
};

export default function AddMovieScreen({ movieId }: AddMovieScreenProps) {
  const isEditMode = Boolean(movieId);

  const [isAdmin, setIsAdmin] = useState(false);
  const [ready, setReady] = useState(false);
  const [formError, setFormError] = useState("");
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);

  useEffect(() => {
    if (!supabase) {
      setReady(true);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setIsAdmin(Boolean(data.session));
      setReady(true);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAdmin(Boolean(session));
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    setEditingMovie(null);
    setFormError("");

    const id = Number(movieId);
    if (!movieId || !id || !supabase) {
      return;
    }

    let cancelled = false;
    supabase
      .from("movies")
      .select("id, title, actors, release_year")
      .eq("id", id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (cancelled) {
          return;
        }
        if (error) {
          setFormError(error.message);
        } else if (data) {
          setEditingMovie(toMovie(data as MovieRow));
        } else {
          setFormError("Movie not found.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [movieId]);

  async function handleSubmit(title: string, actors: string, releaseYear: number) {
    const message = validateMovie(title, actors, releaseYear);
    if (message) {
      setFormError(message);
      return false;
    }
    setFormError("");

    if (!supabase) {
      setFormError("Add Supabase keys to .env.local first.");
      return false;
    }

    const payload = toRowPayload(title, actors, releaseYear);

    if (editingMovie) {
      const { error } = await supabase
        .from("movies")
        .update(payload)
        .eq("id", editingMovie.id);
      if (error) {
        setFormError(error.message);
        return false;
      }
      sessionStorage.setItem("imrFlash", "Movie updated.");
      window.location.href = "/";
      return true;
    }

    const { error } = await supabase.from("movies").insert(payload);
    if (error) {
      setFormError(error.message);
      return false;
    }

    sessionStorage.setItem("imrFlash", "Movie added.");
    window.location.href = "/";
    return true;
  }

  const waitingForMovie = isEditMode && !editingMovie && !formError;

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto p-6 space-y-4">
      <Link
        href="/"
        aria-label="Back to movies"
        className="inline-block text-2xl leading-none text-slate-700 hover:text-slate-900"
      >
        ←
      </Link>
      <h1 className="text-2xl font-bold text-slate-900">
        {isEditMode ? "Edit a movie" : "Add a movie"}
      </h1>

      {!ready || waitingForMovie ? (
        <p className="text-sm text-slate-500">Loading...</p>
      ) : !isAdmin ? (
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <p>Please log in as admin first.</p>
          <Link
            href="/login"
            className="mt-4 inline-block rounded bg-slate-900 px-4 py-2 text-sm text-white"
          >
            Login
          </Link>
        </section>
      ) : (
        <MovieForm
          key={movieId ?? "new"}
          editingMovie={editingMovie}
          error={formError}
          onSubmit={handleSubmit}
          onCancel={() => {
            window.location.href = "/";
          }}
        />
      )}
    </main>
  );
}
