import "./globals.css";
export const metadata = { title: process.env.NEXT_PUBLIC_APP_NAME || "fdgrc Audio" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="bg-white shadow">
          <div className="container flex items-center justify-between">
            <h1 className="text-xl font-semibold">{process.env.NEXT_PUBLIC_APP_NAME || "fdgrc Audio"}</h1>
            <nav className="space-x-4">
              <a className="text-slate-700" href="/">Home</a>
              <a className="text-slate-700" href="/generate">Generate</a>
              <a className="text-slate-700" href="/gallery">Gallery</a>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="container text-sm text-slate-500 mt-12">© {(new Date()).getFullYear()} — fdgrc Audio</footer>
      </body>
    </html>
  );
}
