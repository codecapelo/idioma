import { getAuth } from "@/lib/server/auth";

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

const forward =
  (method: Method) => (request: Request, context: RouteContext<"/api/auth/[...path]">) => {
    const auth = getAuth();
    if (!auth) return Response.json({ error: "accounts_disabled" }, { status: 404 });
    return auth.handler()[method](request, context);
  };

export const GET = forward("GET");
export const POST = forward("POST");
export const PUT = forward("PUT");
export const PATCH = forward("PATCH");
export const DELETE = forward("DELETE");
