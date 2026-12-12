import Link from 'next/link'

/**
 * Clean navbar brand with the user's profile avatar and name.
 */
export function NavbarBrand() {
  return (
    <Link
      href="/"
      aria-label="Syed Muhemin Ali - Home"
      className="flex items-center gap-2.5 font-semibold tracking-tight transition hover:opacity-85"
    >
      <span className="size-9 shrink-0 overflow-hidden rounded-full border border-border bg-muted">
        <img
          src="/muhemin.jpeg"
          alt="Syed Muhemin Ali"
          className="size-full object-cover object-[center_22%]"
        />
      </span>
      <span className="text-sm font-semibold sm:text-base">Syed Muhemin Ali</span>
    </Link>
  )
}
