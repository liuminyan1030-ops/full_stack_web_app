/*
  Student Name: Iris Dunbar
  Date: November 29, 2026

  Program: IMR add-movie page.
  This client page is a separate route at /add. Only a signed-in admin can
  insert a row into the movies table. The form itself is the MovieForm child. This page validates the
  three fields, writes the row, and shows a success message.


  Input: the current auth session, plus title, actors, and release year
  from MovieForm. Environment keys are read through the supabase client.
  Processing: getSession sets isAdmin. validateMovie checks the three fields.
  A valid payload is inserted into public.movies as title, actors, release_year.
  Output: a login reminder for guests, or MovieForm and a success message
  for an admin.
*/

"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import MovieForm from "@/components/MovieForm";
import type { Movie } from "@/lib/types";
import { supabase } from "@/lib/supabase";
import { validateMovie } from "@/lib/validateMovie";
import { toMovie, toRowPayload, type MovieRow } from "@/lib/movieRow";

function AddMovieContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const idParam = searchParams.get("id");
  const isEditMode = Boolean(idParam);

  const [isAdmin, setIsAdmin] = useState(false);
  const [ready, setReady] = useState(false);
  const [formError, setFormError] = useState("");
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);

  // PART 1 — find out if an admin session exists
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

  // PART 1b — every time the id in the URL changes, reset, then load if needed
  useEffect(() => {
    setEditingMovie(null);
    setFormError("");

    const id = Number(idParam);
    if (!idParam || !id || !supabase) {
      return;
    }

    let cancelled = false;
    supabase
      .from("movies")
      .select("id, title, actors, release_year")
      .eq("id", id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (cancelled) return;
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
  }, [idParam]);

  // PART 2 — validate, then insert or update one movie row (unchanged)
  async function handleSubmit(title: string, actors: string, releaseYear: number) {
    const message = validateMovie(title, actors, releaseYear);
    if (message) {
      setFormError(message);
      return false;
    }
    setFormError("");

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

  // Don't show an empty "add" form while an edit is still loading
  const waitingForMovie = isEditMode && !editingMovie && !formError;

  // PART 3 — guests are asked to log in; admins see the form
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
          key={idParam ?? "new"}
          editingMovie={editingMovie}
          error={formError}
          onSubmit={handleSubmit}
          onCancel={() => router.push("/")}
        />
      )}
    </main>
  );
}

export default function AddMoviePage() {
  return (
    <Suspense fallback={<p className="p-6 text-sm text-slate-500">Loading...</p>}>
      <AddMovieContent />
    </Suspense>
  );
}