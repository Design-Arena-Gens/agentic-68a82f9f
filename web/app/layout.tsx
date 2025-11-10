import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://agentic-68a82f9f.vercel.app'),
  title: {
    template: '%s | Full?Stack Developer',
    default: 'Full?Stack Developer Portfolio',
  },
  description:
    'A modern, elegant portfolio showcasing full?stack projects, experience, and contact info.',
  openGraph: {
    title: 'Full?Stack Developer Portfolio',
    description:
      'A modern, elegant portfolio showcasing full?stack projects, experience, and contact info.',
    url: 'https://agentic-68a82f9f.vercel.app',
    siteName: 'Full?Stack Developer Portfolio',
    images: [
      {
        url: '/og.svg',
        width: 1200,
        height: 630,
        alt: 'Portfolio preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Full?Stack Developer Portfolio',
    description:
      'A modern, elegant portfolio showcasing full?stack projects, experience, and contact info.',
    images: ['/og.svg'],
  },
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-bg text-fg antialiased`}>
        <ThemeProvider>
          <div className="min-h-dvh flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
