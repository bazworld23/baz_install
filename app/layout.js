import { Manrope } from "next/font/google"; // Import Manrope instead of Geist
import "./globals.css";
import ThemeProviderWrapper from './components/ThemeProviderWrapper';

const manrope = Manrope({ // Configure Manrope font
  subsets: ["latin"],
  variable: "--font-manrope", // Optional: Define a CSS variable name for the font family
});

export const metadata = {
  icons: {
    icon: 'instal-website_logo.ico',
  },
  title: 'inst[all] - Συναρμολόγηση Επίπλων στην Αττική',
  description: 'Επαγγελματική συναρμολόγηση επίπλων, τοποθέτηση βάσης τηλεόρασης και επιτοίχιες αναρτήσεις. Αξιόπιστες υπηρεσίες σε όλη την Αττική.',
  keywords: [
    'συναρμολόγηση επίπλων', 'συναρμολόγηση επίπλων Αθήνα', 'τοποθέτηση βάσης τηλεόρασης',
    'συναρμολόγηση ντουλάπας', 'κρέμασμα καθρέφτη', 'τοποθέτηση κάδρου',
    'συναρμολόγηση ΙΚΕΑ', 'τοποθέτηση τηλεόρασης τοίχου', 
    'τοποθέτηση κουρτινόξυλων', 'συναρμολόγηση επίπλων Αθήνα',
    'τοποθέτηση επίπλων Αττική', 'άμεση εξυπηρέτηση συναρμολόγηση'
  ],
    openGraph: {
    title: 'inst[all]',
    description: 'Εξειδικευμένες υπηρεσίες συναρμολόγησης επίπλων σε προσιτές τιμές',
    type: 'website',
    locale: 'el_GR',
    url: 'https://www.instal.gr',
    images: ['/instal-website_logo.png']
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="el">
      <body className={`${manrope.variable} font-sans`}>
        <ThemeProviderWrapper>
          {children}
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}