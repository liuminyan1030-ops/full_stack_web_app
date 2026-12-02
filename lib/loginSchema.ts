/*
  Student Name: Minyan Liu
  Student ID: 000973198
  Date: December 1, 2026

  Program: Zod schema for the IMR login form.
  TypeScript only checks types while we write code. It cannot stop a guest
  from typing a bad email in the browser. Zod runs when the form is
  submitted and checks the real string values. Email must look like an
  email. Password must not be empty. The login page calls safeParse
  before it talks to Supabase.

  Input: email and password strings from the login form.
  Processing: trim the email, require a valid email format, and require
  a password of at least six characters.
  Output: success with clean values, or an error message for the page.
*/

import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Please enter a valid email address."),
  password: z
    .string()
    .min(1, "Password is required.")
    .min(6, "Password must be at least 6 characters."),
});
