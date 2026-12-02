
import {NextResponse} from 'next/server';
import type {NextRequest} from 'next/server';
export function proxy(request: NextRequest) {

    console.log("Proxy will render Here");

    const refreshToken = request.cookies.get("refreshToken")?.value;

    console.log("refreshToken in Proxy: ", refreshToken);

    if (!refreshToken ?.valueOf && request.nextUrl.pathname === "/dashboard") {

        return NextResponse.redirect(new URL("/login", request.url));
    }
    return NextResponse.next();

}

export const config = {
    matcher: ['/about/path*','/dashboard/path*']
}