export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif" }}>
        <header style={{ padding: '12px 16px', borderBottom: '1px solid #eee', display:'flex', gap:12 }}>
          <a href="/">Pocket Poetry</a>
          <nav style={{ display: 'flex', gap: 12 }}>
            <a href="/poems">Poems</a>
            <a href="/poets">Poets</a>
            <a href="/collections">Collections</a>
          </nav>
        </header>
        <main style={{ padding: '24px', maxWidth: 900, margin: '0 auto' }}>{children}</main>
        <footer style={{ padding: '24px', borderTop: '1px solid #eee', marginTop: 48 }}>
          <small>© Pocket Poetry</small>
        </footer>
      </body>
    </html>
  );
}
