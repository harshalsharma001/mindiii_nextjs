function response404() {
  return Response.json(
    { code: 404, message: "Route not found" },
    { status: 404 }
  );
}

export const GET = response404;
export const POST = response404;
export const PUT = response404;
export const DELETE = response404;
export const PATCH = response404;
