/*
  Student Name: Iris Dunbar
  Date: November 29, 2026

  Program: IMR edit-movie page at /add/[id].
  Next.js gives this page a params prop from the URL. The page awaits
  params, then passes id down to AddMovieScreen as a prop.

  Input: params.id from /add/5.
  Processing: const { id } = await params, then render the form child.
  Output: the edit-movie screen for that id.
*/

import AddMovieScreen from "@/components/AddMovieScreen";

export const instant = false;

type EditMoviePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditMoviePage({ params }: EditMoviePageProps) {
  const { id } = await params;
  return <AddMovieScreen movieId={id} />;
}
