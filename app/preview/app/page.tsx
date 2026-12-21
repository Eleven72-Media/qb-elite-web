import { redirect } from "next/navigation";

/**
 * The app marketing page was retired Dec 2026 in favor of one-time
 * video packages. Old links land on the videos page instead.
 */
export default function AppPageRedirect() {
  redirect("/preview/videos");
}
