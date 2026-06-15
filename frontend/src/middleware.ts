import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

// Pages that require sign-in. Landing page and docs stay public.
const isProtected = createRouteMatcher([
  '/dashboard(.*)',
  '/download(.*)',
  '/checkout(.*)',
])

export default clerkMiddleware((auth, req) => {
  if (isProtected(req)) auth().protect()
})

export const config = {
  matcher: ['/((?!_next|.*\\..*).*)', '/'],
}