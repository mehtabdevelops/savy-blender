// Declare CSS module types for side-effect CSS imports to satisfy TypeScript
declare module '*.css'

import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
// @ts-ignore: Allow side-effect CSS import in this file
import './globals.css'

export const metadata: Metadata = {
  title: 'Savy — AI Blender Assistant',
  description: 'Type what you want. Savy writes the bpy code and runs it directly inside Blender.',
}
 
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </ClerkProvider>
  )
}