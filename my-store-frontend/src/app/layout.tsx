 import './globals.css';
  function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="p-4 shadow">
          <h1 className="text-xl font-bold">MyStore</h1>
        </header>
        <main className="p-4">{children}</main>
      </body>
    </html>
  );
}

module.exports = RootLayout