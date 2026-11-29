/*
  Student Name: Hoang Yen Nguyen
  Date: November 29, 2026

  Program: Root layout for the IMR movie portal.
  This server file wraps every route in the App Router. The custom static
  navbar and the company footer must appear on the movies page, the login
  page, and the add page. The body uses a flex column so the footer stays
  at the bottom of the viewport. Page metadata sets the browser tab title.
  

  Input: children, which is the active page (/, /login, or /add).
  Processing: import global CSS, then render Navbar, the page, and Footer
  in order inside the html and body tags.
  Output: the full page shell for every IMR route.
*/

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "IMR Movie Portal",
  description: "Internet Movies Rental Company movie database",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-100">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
