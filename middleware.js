import { NextResponse } from 'next/server'

export function middleware(request) {
  const pathname = request.nextUrl.pathname.toLowerCase()

  // Spam also arrived as a query on the home page: /?shopdetail/123_htm
  const query = request.nextUrl.search.toLowerCase()

  // Block legacy PHP & spam URLs
  if (
    pathname.includes('index.php') ||
    pathname.includes('pcmypage') ||
    pathname.includes('shopdetail') ||
    pathname.includes('/product/edit') ||
    query.startsWith('?shopdetail')
  ) {
    return new NextResponse('Gone', { status: 410 })
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next|favicon.ico|robots.txt|sitemap.xml).*)'],
}