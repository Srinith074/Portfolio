
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import './globals.css';
import { Header } from '../components/ui';

const title = 'Sana Srinith | AI & ML Developer';

const description =
  'B.Tech Artificial Intelligence and Machine Learning student at Sreenidhi University. Exploring AI, machine learning and full-stack development. Open to internship opportunities.';

export const metadata: Metadata = {
    metadataBase: new URL('https://www.srinith.in'),

  title: {
    default: title,
    template: '%s | Sana Srinith',
  },

  description,

  applicationName: 'Sana Srinith Portfolio',

  authors: [
    {
      name: 'Sana Srinith',
      url: 'https://srinith.in',
    },
  ],

  creator: 'Sana Srinith',

  keywords: [
    'Sana Srinith',
    'Srinith Sana',
    'AI ML Student',
    'Artificial Intelligence',
    'Machine Learning',
    'Full Stack Development',
    'Python',
    'Sreenidhi University',
    'Developer Portfolio',
  ],

  robots: {
    index: true,
    follow: true,
  },


openGraph: {
  type: 'website',
  locale: 'en_IN',
  siteName: 'Sana Srinith Portfolio',
  title,
  description,
  images: [
    {
      url: 'https://www.srinith.in/social-preview-v2.png',
      width: 1200,
      height: 630,
      type: 'image/png',
      alt: 'Sana Srinith — AI & ML Developer Portfolio',
    },
  ],
},

twitter: {
  card: 'summary_large_image',
  title,
  description,
  images: [
    'https://www.srinith.in/social-preview-v2.png',
  ],
},
};
export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Header />

        <main className="shell">
          {children}
        </main>

        <footer className="shell footer">
          <span>
            <strong>SS. / Sana Srinith</strong>
            <br />
            © {new Date().getFullYear()} · Built with Next.js
          </span>

          <a href="/contact">Contact ↗</a>

          <a
            href="https://github.com/Srinith074"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/srinith-sana-a66741333/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
        </footer>

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
