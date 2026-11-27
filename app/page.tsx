/*
 * Name: 
 * Date: November 20, 2026
 * Description: Movies list page. This file is a server component.
 *              It has NO movie state. MoviePortal (child, "use client") owns the data.
 * Input: none
 * Processing: render the portal
 * Output: IMR home page
 */

import MoviePortal from "@/components/MoviePortal";

export default function Home() {
  return (
    <main className="flex-1 w-full max-w-5xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold text-slate-900">Movie Database</h1>
      <p className="text-slate-600">
        Guests can browse titles, actors, and release years. Admins can add, edit, and delete.
      </p>
      <MoviePortal />
    </main>
  );
}
