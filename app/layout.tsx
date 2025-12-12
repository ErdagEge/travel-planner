import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Family Travel Planner",
  description: "Internal travel planner for family trips",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="border-b">
          <div className="mx-auto max-w-4xl px-4 py-4 flex items-center justify-between">
            <Link href="/" className="font-semibold">
              Family Travel Planner
            </Link>

            <nav className="flex gap-4 text-sm">
              <Link href="/plan" className="hover:underline">
                Plan
              </Link>
              <Link href="/trips" className="hover:underline">
                Trips
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
