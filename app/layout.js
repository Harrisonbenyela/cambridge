import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { dbConnect } from "@/lib/mongodb";
import SiteContent from "@/lib/models/SiteContent";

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
    "Quality bilingual (English/French) nursery and primary education in Nguem Afanayo I, Yaoundé. Admissions open for 2026/2027.",
};

async function getContact() {
  try {
    await dbConnect();
    const doc = await SiteContent.findOne({ key: "contact" }).lean();
    return doc?.en || null;
  } catch (e) {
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
