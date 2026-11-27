import { auth } from "@/auth";

export default auth;

export const config = {
  matcher: ["/projects/create", "/projects/:id/edit"],
};
