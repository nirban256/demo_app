import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Red_Hat_Mono } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const redHatMono = Red_Hat_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-redhat-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Cutline — Direct video at the speed of thought',
  description:
    'Drop raw clips or start from a sentence. Cutline assembles your first cut, scores the rhythm, and hands you a timeline ready for precision edits.',
  openGraph: {
    title: 'Cutline — Direct video at the speed of thought',
    description:
      'Drop raw clips or start from a sentence. Cutline assembles your first cut, scores the rhythm, and hands you a timeline ready for precision edits.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cutline — Direct video at the speed of thought',
    description:
      'Drop raw clips or start from a sentence. Cutline assembles your first cut, scores the rhythm, and hands you a timeline ready for precision edits.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${cormorant.variable} ${plusJakarta.variable} ${redHatMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('cutline-theme');if(s==='light'){document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');}}catch(e){document.documentElement.classList.add('dark');}})();`,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased transition-colors duration-state-change"
      >
        {children}
      </body>
    </html>
  );
}
