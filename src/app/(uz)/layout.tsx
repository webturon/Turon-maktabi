import RootDocument from '@/components/RootDocument'
import { buildMetadata } from '@/lib/metadata'

// Root layout of the Uzbek site, served at "/".
export const metadata = buildMetadata('uz')
export { viewport } from '@/lib/metadata'

export default function UzLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="uz">{children}</RootDocument>
}
