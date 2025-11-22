export const metadata = {
  title: 'Prompt Generator',
  description: 'Generate creative prompts for any occasion',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
