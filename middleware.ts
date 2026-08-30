import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  locales: ["so", "en"],
  defaultLocale: "so",
  localePrefix: "always",
});

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
