import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cardboard — Make any video you can think of",
  description:
    "Make any video you can think of — an agentic video editor for building the story, shaping the edit, and publishing anywhere.",
  openGraph: {
    title: "Cardboard — Make any video you can think of",
    description:
      "Make any video you can think of — an agentic video editor for building the story, shaping the edit, and publishing anywhere.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cardboard — Make any video you can think of",
    description:
      "Make any video you can think of — an agentic video editor for building the story, shaping the edit, and publishing anywhere.",
  },
};

const themeScript = `
(function() {
  try {
    var saved = localStorage.getItem('cardboard-theme');
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        suppressHydrationWarning
        className="bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased selection:bg-accent selection:text-light-on-primary transition-colors duration-150"
      >
        {children}
      </body>
    </html>
  );
}
