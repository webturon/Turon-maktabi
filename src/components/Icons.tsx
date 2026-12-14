import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function Svg({ size = 20, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  )
}

export const ArrowRight = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </Svg>
)

export const ArrowUpRight = (p: IconProps) => (
  <Svg {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Svg>
)

export const ArrowUp = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 20V4M6 10l6-6 6 6" />
  </Svg>
)

export const Phone = (p: IconProps) => (
  <Svg {...p}>
    <path d="M21 16.4v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.7 2 2 0 0 1 3.1 1.5h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.1 9.4a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </Svg>
)

export const MapPin = (p: IconProps) => (
  <Svg {...p}>
    <path d="M19.5 10c0 5.5-7.5 11.5-7.5 11.5S4.5 15.5 4.5 10a7.5 7.5 0 0 1 15 0Z" />
    <circle cx="12" cy="10" r="2.6" />
  </Svg>
)

export const Clock = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 6.5V12l3.5 2" />
  </Svg>
)

export const Telegram = (p: IconProps) => (
  <Svg {...p}>
    <path d="M21.5 3.5 2.8 10.7c-.8.3-.8 1.4 0 1.7l4.7 1.6 1.8 5.6c.2.7 1.1.9 1.6.4l2.7-2.5 4.9 3.6c.6.4 1.4.1 1.6-.6l3.1-15.2c.2-.9-.7-1.6-1.6-1.3Z" />
    <path d="m7.5 14 10-7.2-7.7 8.6" />
  </Svg>
)

export const Instagram = (p: IconProps) => (
  <Svg {...p}>
    <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
    <circle cx="12" cy="12" r="4.25" />
    <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
  </Svg>
)

export const Menu = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 8.5h17M3.5 15.5h17" />
  </Svg>
)

export const Close = (p: IconProps) => (
  <Svg {...p}>
    <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" />
  </Svg>
)

export const ChevronLeft = (p: IconProps) => (
  <Svg {...p}>
    <path d="M15 5l-7 7 7 7" />
  </Svg>
)

export const ChevronRight = (p: IconProps) => (
  <Svg {...p}>
    <path d="M9 5l7 7-7 7" />
  </Svg>
)

export const Plus = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
)

export const Copy = (p: IconProps) => (
  <Svg {...p}>
    <rect x="9" y="9" width="11.5" height="11.5" rx="2" />
    <path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" />
  </Svg>
)

export const Check = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4.5 12.5l5 5L19.5 7" />
  </Svg>
)

export const Expand = (p: IconProps) => (
  <Svg {...p}>
    <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
  </Svg>
)

export const Chat = (p: IconProps) => (
  <Svg {...p}>
    <path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 19.8l1.1-4A8 8 0 1 1 20 11.5Z" />
    <path d="M8.6 11.6h.01M12 11.6h.01M15.4 11.6h.01" strokeWidth={2.4} />
  </Svg>
)

/** Eight-pointed star (two overlapping squares), a classic Central Asian ornament. */
export const Star8 = ({ size = 12, ...rest }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    <path fill="currentColor" d="M12 1.5 22.5 12 12 22.5 1.5 12Z M4.6 4.6h14.8v14.8H4.6Z" />
  </svg>
)

export const AdvantageIcon = ({ name, ...p }: IconProps & { name: string }) => {
  switch (name) {
    case 'person':
      return (
        <Svg {...p}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </Svg>
      )
    case 'bulb':
      return (
        <Svg {...p}>
          <path d="M9 18h6M10 21.5h4M12 2.5a6.5 6.5 0 0 0-3.8 11.8c.5.4.8 1 .8 1.6V16h6v-.1c0-.6.3-1.2.8-1.6A6.5 6.5 0 0 0 12 2.5Z" />
        </Svg>
      )
    case 'heart':
      return (
        <Svg {...p}>
          <path d="M20.4 4.9a5.2 5.2 0 0 0-7.4 0L12 6l-1-1.1a5.2 5.2 0 0 0-7.4 7.4l1 1L12 20.7l7.4-7.4 1-1a5.2 5.2 0 0 0 0-7.4Z" />
        </Svg>
      )
    case 'home':
      return (
        <Svg {...p}>
          <path d="M3.5 10.5 12 3.5l8.5 7V20.5h-17Z" />
          <path d="M9.5 20.5v-6h5v6" />
        </Svg>
      )
    case 'book':
      return (
        <Svg {...p}>
          <path d="M2.5 5h6A3.5 3.5 0 0 1 12 8.5V20a2.5 2.5 0 0 0-2.5-2.5h-7Z" />
          <path d="M21.5 5h-6A3.5 3.5 0 0 0 12 8.5V20a2.5 2.5 0 0 1 2.5-2.5h7Z" />
        </Svg>
      )
    default:
      return (
        <Svg {...p}>
          <path d="M12 21v-9M12 12c0-4-2.8-7-7.5-7 0 4 2.8 7 7.5 7ZM12 14.5c0-3.3 2.4-6.2 7-6.2 0 3.6-2.4 6.2-7 6.2Z" />
        </Svg>
      )
  }
}
