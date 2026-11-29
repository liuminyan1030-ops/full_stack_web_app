/*
  Student Name: Minyan Liu
  Date: November 29, 2026

  Program: Custom static navbar for the IMR movie portal.
  This file is a server component. It does not read login state, so the
  Movies and Login links always show, even for guests. Add movie is not
  in the navbar. Admins open /add from a button on the list page.

  Input: none. There are no props.
  Processing: render two Next.js Link elements with fixed href values
  for / and /login.
  Output: the site header that appears at the top of every page.
*/

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <p className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold tracking-wide text-white">
          IMR
        </p>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/" className="hover:text-blue-500 hover:underline">
            Movies
          </Link>
          <Link href="/login" className="hover:text-blue-500 hover:underline">
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}
