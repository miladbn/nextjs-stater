import { Noto_Sans_Arabic } from "next/font/google"

import { DirectionProvider } from "@/components/ui/direction"
import { Providers } from "@/lib/providers"

const fontSans = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-sans",
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" className={fontSans.variable}>
      <body>
        <Providers>
          <DirectionProvider direction="rtl">{children}</DirectionProvider>
        </Providers>
      </body>
    </html>
  )
}