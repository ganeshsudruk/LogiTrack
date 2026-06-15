/**
 * Root page — redirects to the dashboard.
 * If the user is not authenticated, the dashboard's ProtectedRoute
 * will redirect them to the login page.
 */

import { redirect } from "next/navigation";

export default function Home() {
  redirect("/dashboard");
}
