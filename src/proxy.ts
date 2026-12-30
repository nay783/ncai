import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // "\\." in source is a literal dot in the pattern. A single backslash ("\.") collapses to ".", which
  // excluded every path with any character after it, so only "/" reached the locale proxy
  // and unprefixed routes such as /work returned 404.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
