/*
  Student Name: Iris Dunbar
  Date: November 29, 2026

  Program: IMR movies list page (home route).
  This server component is the default page at /. It does not keep movie
  state and it does not call Supabase. All list, edit, and delete work
  lives in the MoviePortal child, which is a client component.
  The heading introduces the movie database for guests and admins.
 

  Input: none. Next.js renders this file when the user opens /.
  Processing: import MoviePortal and place it under the page heading.
  Output: the Movie Database heading and the live movie portal.
*/

import MoviePortal from "@/components/MoviePortal";

export default function Home() {
  return (
    <main className="flex-1 w-full max-w-5xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold text-slate-900">Movie Database</h1>
      <MoviePortal />
    </main>
  );
}
