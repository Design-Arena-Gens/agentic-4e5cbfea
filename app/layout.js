export const metadata = {
  title: 'ChatGPT Kya Hai?',
  description: 'ChatGPT के बारे में जानकारी',
}

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
