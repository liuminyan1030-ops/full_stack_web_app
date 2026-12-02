/*
  Student Name: Hoang Yen Nguyen

  Date: November 29, 2026

  Program: Footer for the IMR movie portal.
  This footer is rendered from layout.tsx
  so it also appears on /login and /add. It is a server component with
  no props and no database calls. The year is taken from the system date.

  Input: none. There are no props.
  Processing: build three lines of company, contact, and copyright text.
  Output: the site footer at the bottom of every page.
*/

async function Year() {
  "use cache";
  return <span>{new Date().getFullYear()}</span>;
}

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 py-6 mt-auto">
      <div className="max-w-5xl mx-auto px-6 text-center text-sm space-y-1">
        <p className="font-semibold">Internet Movies Rental Company (IMR)</p>
        <p>Email: contact@imr.example | Phone: 403-000-0000 | Calgary, Alberta</p>
        <p>&copy; <Year /> IMR. All rights reserved.</p>
      </div>
    </footer>
  );
}
