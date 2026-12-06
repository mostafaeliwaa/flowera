import type { Metadata } from 'next';
import { Inter, Poppins, Noto_Sans_Arabic, Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';
import { LocaleProvider } from '@/contexts/LocaleContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

const notoSansArabic = Noto_Sans_Arabic({
  weight: ['400', '600', '700'],
  subsets: ['arabic'],
  variable: '--font-arabic',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  weight: ['300', '400', '500'],
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Flow Era - Intelligent Automation Platform',
  description:
    'Flow Era empowers businesses with intelligent automation tailored to their domain. Starting with AD Mind, our marketing analytics assistant.',
  keywords: ['automation', 'AI', 'marketing analytics', 'intelligent workflow'],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.ico',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${notoSansArabic.variable} ${cormorant.variable} ${dmSans.variable}`}>
      <body className="antialiased bg-[#fcfdfe] text-text-primary" suppressHydrationWarning>
        <LocaleProvider>
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}

