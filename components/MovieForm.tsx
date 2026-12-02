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

"use client";

import { useEffect } from "react";
import type { Movie } from "@/lib/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useForm } from "react-hook-form";

const schema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required"),
  actors: z
    .string()
    .trim()
    .min(1, "Actors is required"),
  releaseYear: z
    .number("Release year is required")
    .int("Release year must be a whole number")
    .min(1888, "Invalid release year")
});

type MovieFormProps = {
  editingMovie: Movie | null;
  error: string;
  onSubmit: (
    title: string,
    actors: string,
    releaseYear: number
  ) => void | Promise<boolean | void>;
  onCancel?: () => void;
  onTrySubmit?: () => void;
};

type formData = z.infer<typeof schema>;

export default function MovieForm(props: MovieFormProps) {
  const { editingMovie, error, onSubmit, onCancel, onTrySubmit } = props;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<formData>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: editingMovie?.title ?? "",
      actors: editingMovie?.actors ?? "",
      releaseYear: editingMovie?.releaseYear ?? undefined,
    },
  });

  // Refill the form when the parent switches which movie is being edited
  // (or switches back to add mode).
  useEffect(() => {
    reset({
      title: editingMovie?.title ?? "",
      actors: editingMovie?.actors ?? "",
      releaseYear: editingMovie?.releaseYear ?? undefined,
    });
  }, [editingMovie, reset]);


  async function submit(data: formData) {
    const result = await onSubmit(data.title, data.actors, data.releaseYear);

    if (!editingMovie && result !== false) {
      reset({ title: "", actors: "", releaseYear: undefined });
    }
  }

  return (
    <form
      onSubmit={(event) => {
        onTrySubmit?.();
        void handleSubmit(submit)(event);
      }}
      noValidate
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-6"
    >
      <h2 className="text-lg font-semibold text-slate-900">
        {editingMovie ? "Edit Movie" : "Add Movie"}
      </h2>

      <div className="space-y-1">
        <label htmlFor="title" className="block text-sm font-medium text-slate-700">
          Title
        </label>
        <input
          id="title"
          type="text"
          {...register("title")}
          className={`w-full rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 ${
            errors.title ? "border-red-400" : "border-slate-300"
          }`}
        />
        {errors.title && (
          <p role="alert" className="text-sm text-red-600">
            {errors.title.message}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="actors" className="block text-sm font-medium text-slate-700">
          Actors
        </label>
        <input
          id="actors"
          type="text"
          {...register("actors")}
          className={`w-full rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 ${
            errors.actors ? "border-red-400" : "border-slate-300"
          }`}
        />
        {errors.actors && (
          <p role="alert" className="text-sm text-red-600">
            {errors.actors.message}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label
          htmlFor="releaseYear"
          className="block text-sm font-medium text-slate-700"
        >
          Release Year
        </label>
        <input
          id="releaseYear"
          type="number"
          {...register("releaseYear", { valueAsNumber: true })}
          className={`w-full rounded border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 ${
            errors.releaseYear ? "border-red-400" : "border-slate-300"
          }`}
        />
        {errors.releaseYear && (
          <p role="alert" className="text-sm text-red-600">
            {errors.releaseYear.message}
          </p>
        )}
      </div>

      {/* Error from the parent (e.g. Supabase rejected the save) */}
      {error && (
        <p
          role="alert"
          className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-800"
        >
          {error}
        </p>
      )}

      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded bg-emerald-700 px-4 py-2 text-sm text-white hover:bg-emerald-800 disabled:opacity-50"
        >
          {editingMovie ? "Save Changes" : "Add Movie"}
        </button>

        {editingMovie && onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}