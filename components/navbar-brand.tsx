import Image from 'next/image'
import Link from 'next/link'

/**
 * Clean navbar brand with a crisp, high-DPI profile avatar and name.
 */
export function NavbarBrand() {
  return (
    <Link
      href="/"
      aria-label="Syed Muhemin Ali - Home"
      className="flex items-center gap-2.5 font-semibold tracking-tight transition hover:opacity-85"
    >
      <span className="relative size-9 shrink-0 overflow-hidden rounded-full border border-border bg-muted ring-1 ring-border/60">
        <Image
          src="/muhemin.jpeg"
          alt="Syed Muhemin Ali"
          width={72}
          height={72}
          quality={100}
          priority
          className="size-full scale-110 object-cover object-[center_18%]"
        />
      </span>
      <span className="text-sm font-semibold sm:text-base">Syed Muhemin Ali</span>
    </Link>
  )
}
