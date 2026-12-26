import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { sql } from "@/lib/db";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata = {
  title: "Cambridge Bilingual Nursery and Primary School | Nguem Afanayo I, Yaoundé",
  description:
    "Quality bilingual (English/French) nursery and primary education in Nguem Afanayo I, Yaoundé. Admissions open for 2027/2028.",
};

async function getContact() {
  try {
    const rows = await sql`SELECT en FROM site_content WHERE key = 'contact' LIMIT 1`;
    return rows[0]?.en || null;
  } catch {
    return null;
  }
}

export default async function RootLayout({ children }) {
  const contact = await getContact();

  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${inter.variable} font-body antialiased bg-cream text-navy`}>
        <LanguageProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer contact={contact} />
        </LanguageProvider>
      </body>
    </html>
  );
}