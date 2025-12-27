import "../styles/globals.css";
import { Cairo } from "next/font/google";

const cairo = Cairo({ subsets: ["arabic", "latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>
        <div className="min-h-screen flex flex-col items-center">
          {children}
        </div>
      </body>
    </html>
  );
}