import Image from 'next/image'
import { Star8 } from './Icons'

type PhotoProps = {
  src: string
  alt: string
  sizes: string
  className?: string
  preload?: boolean
  position?: string
  fit?: 'cover' | 'contain'
}

/** Photo that fills its (relatively positioned) parent. */
export function Photo({
  src,
  alt,
  sizes,
  className = '',
  preload,
  position,
  fit = 'cover',
}: PhotoProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      fetchPriority={preload ? 'high' : undefined}
      className={`${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
      style={position ? { objectPosition: position } : undefined}
    />
  )
}

/** Thin outline of the pointed arch, drawn around an arch photo. */
export function ArchOutline({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none absolute ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0.5 100V34C0.5 16 22 5 50 0.5C78 5 99.5 16 99.5 34V100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function Kicker({
  children,
  tone = 'dark',
}: {
  children: React.ReactNode
  tone?: 'dark' | 'light'
}) {
  return (
    <p className={`kicker ${tone === 'light' ? 'text-gold-light' : 'text-gold-deep'}`}>
      <Star8 size={11} className={tone === 'light' ? 'text-gold' : 'text-gold'} />
      {children}
    </p>
  )
}

/** The official logo, shown untouched. Its background is #1a1a1a (= ink). */
export function LogoMark({
  alt,
  size = 52,
  className = '',
}: {
  alt: string
  size?: number
  className?: string
}) {
  return (
    <Image
      src="/brand/turon-logo-240.webp"
      alt={alt}
      width={size}
      height={size}
      unoptimized
      className={`shrink-0 ${className}`}
    />
  )
}
