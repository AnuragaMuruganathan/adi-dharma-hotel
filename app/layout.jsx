import { Marcellus, Mulish } from "next/font/google";
import "./globals.css";

const display = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const text = Mulish({ subsets: ["latin"], variable: "--font-text", display: "swap" });

export const metadata = {
  metadataBase: new URL("https://www.adidharmahotelkuta.com"),
  title: "Adi Dharma Hotel Kuta | Hotel in Kuta, Bali",
  description:
    "Adi Dharma Hotel Kuta: garden rooms, swimming pool and sunken bar on Jalan Benesari, close to Kuta beach, shopping and dining.",
  openGraph: { images: ["/img/pool.webp"], title: "Adi Dharma Hotel Kuta", type: "website" },
};
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
