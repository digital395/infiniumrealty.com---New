import "./globals.css";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Footer from "@/components/common/Footer";
import Header from "@/components/common/Navbar";
import EnquiryModalProvider from "@/components/common/EnquiryModal";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-cormorant",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <EnquiryModalProvider>
          <Header />
          {/* your existing header */}
          {children}
          <Footer />
        </EnquiryModalProvider>
      </body>
    </html>
  );
}
