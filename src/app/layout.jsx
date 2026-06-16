import './globals.css'

export const metadata = {
  title: 'Muhammad Ali Khan — Full Stack Developer',
  description: 'Full Stack Developer specializing in the MERN stack and Next.js. Building end-to-end web applications with clean, optimized code.',
  keywords: 'Full Stack Developer, MERN Stack, React, Next.js, Node.js, MongoDB, Pakistan',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      </head>
      <body>{children}</body>
    </html>
  )
}
