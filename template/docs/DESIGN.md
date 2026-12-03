# Design System Guide

Use this guide when adding or changing user-facing UI. The starter should stay
usable on mobile without extra redesign work.

## App Shell

- The authenticated app uses a persistent left navigation in
  `components/app-sidebar.tsx`.
- Add top-level navigation items to `components/app-sidebar.tsx`, not to
  individual pages or `app/(app)/layout.tsx`.
- Keep the mobile shell as a compact left rail. Do not replace it with a top
  header, bottom tab bar, or hidden drawer unless the whole shell is redesigned.
- Protected pages render inside the shared content frame in
  `app/(app)/layout.tsx`; avoid adding another full-page wrapper with competing
  margins.

## Responsive Defaults

- Design mobile first, then enhance at `sm`, `md`, and `lg` breakpoints.
- Use `min-w-0` on flexible content that can contain long text.
- Page actions should stack full-width on mobile and become inline on larger
  screens, for example `className="w-full sm:w-auto"`.
- Prefer responsive grids such as `grid gap-3 sm:grid-cols-2 lg:grid-cols-3`.
- Test new screens at roughly 390px wide and 1440px wide before considering the
  UI done.

## Page Structure

- Start pages with a compact header: `h1` plus optional one-line muted context.
- Use `text-2xl sm:text-3xl` for page titles. Reserve larger type for true
  marketing or editorial pages.
- Keep the main content width inside the existing app layout. Use narrower
  `max-w-*` only for forms or detail views that benefit from shorter lines.
- Empty states should use the same card system and provide the next relevant
  action when one exists.

## Components

- Use shadcn/ui primitives from `components/ui/` before creating new base UI.
- Use `buttonVariants()` on `Link` for navigation buttons; this shadcn version
  does not support `Button asChild`.
- Use `lucide-react` icons in icon buttons and primary actions when an icon
  improves scanability.
- Keep cards shallow: no card-inside-card layouts.
- Keep card radii at the shared `rounded-lg` scale unless a local component has
  a strong reason to differ.

## Visual Style

- The theme tokens in `app/globals.css` are the source of truth for color,
  radius, and chart accents.
- Avoid one-color interfaces. Use the existing neutral surface, blue primary,
  and green accent tokens instead of inventing a new palette per feature.
- Do not add decorative gradient blobs, oversized hero sections, or marketing
  panels to authenticated workflow screens.
- Prefer dense, scannable operational UI: clear hierarchy, restrained borders,
  predictable spacing, and obvious actions.
