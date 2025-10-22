export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{margin:0, fontFamily:'Inter, system-ui, Arial', background:'#0f0f11', color:'#e5e7eb'}}>
        {children}
      </body>
    </html>
  )
}
