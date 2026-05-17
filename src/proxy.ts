import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const token = await getToken({ req: request, secret: process.env.AUTH_SECRET });

    const protectedPaths = ["/ingredients", "/recipes/add", "/recipes/"];

    if (protectedPaths.some((path) => pathname.startsWith(path))) {
        if (!token) {
            const url = new URL("/error", request.url);
            url.searchParams.set("message", "Unauthorized");
            return NextResponse.redirect(url);
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/ingredients", "/recipes/add", "/recipes/:id/edit"],
};
