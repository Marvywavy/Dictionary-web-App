import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import DictionaryProvider from '@/Context/DictionaryContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Dictionary App',
  description: 'imple Dictionary using API',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} dark:bg-dark`}>
        <DictionaryProvider>
          {children}
        </DictionaryProvider>
      </body>
    </html>
  )
}
