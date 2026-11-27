import type { NextAuthConfig } from "next-auth";

const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request }) {
      const pathname = request.nextUrl.pathname;
      const isProtectedRoute =
        pathname === "/projects/create" ||
        /^\/projects\/[^/]+\/edit\/?$/.test(pathname);

      if (isProtectedRoute) {
        return Boolean(auth?.user);
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;

export default authConfig;
