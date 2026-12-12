import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Sends visitors to /en or /ar (based on their browser language)
// when the URL has no language in it.
export default createMiddleware(routing);

export const config = {
  // Run on all paths except Next.js internals and files with a dot (e.g. icon.svg)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
