import "./globals.css"
import type { Metadata } from "next"
import { Space_Grotesk } from "next/font/google"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
})

export const metadata: Metadata = {
  title: "Faustine Degaille · Développeuse front-end",
  description:
    "Portfolio de Faustine Degaille, développeuse front-end (Next.js, React, TypeScript) diplômée du BUT MMI. À la recherche d'un poste de développeuse front-end, basée à Compiègne.",
  openGraph: {
    title: "Faustine Degaille · Développeuse front-end",
    description:
      "Développeuse front-end diplômée du BUT MMI, à la recherche d'un poste. Basée à Compiègne.",
    type: "website",
    locale: "fr_FR",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={spaceGrotesk.variable}>
      <body>{children}</body>
    </html>
  )
}
