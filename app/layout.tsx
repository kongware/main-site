import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
})

export const metadata: Metadata = {
  title: "Kongware - Inovacao e Desenvolvimento de Software",
  description:
    "A Kongware e uma celula de inovacao focada no desenvolvimento de solucoes de software criativas e eficientes para diversos desafios tecnologicos.",
  openGraph: {
    title: "Kongware - Inovacao e Desenvolvimento de Software",
    description:
      "A Kongware e uma celula de inovacao focada no desenvolvimento de solucoes de software criativas e eficientes para diversos desafios tecnologicos.",
    url: "https://kongware.wuaze.com/",
    type: "website",
    locale: "pt_BR",
  },
}

export const viewport: Viewport = {
  themeColor: "#5D3A9B",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
