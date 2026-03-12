import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { OrgSchema } from "@/components/ui/StructuredData";
import { CompareProvider } from "@/store/CompareContext";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "PinPlug Pvt Ltd | Premium B2B Electronics Supplier Jaipur",
  description: "Leading electronics wholesaler in Jaipur. Bulk supplier of large appliances, gadgets, and small electronics for businesses and institutions.",
  keywords: ["electronics wholesaler Jaipur", "bulk AC supplier Jagatpura", "wholesale headphones Jaipur", "B2B electronics Jaipur"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${montserrat.variable}`}>
        <CompareProvider>
          <OrgSchema />
          {children}
        </CompareProvider>
      </body>
    </html>
  );
}
