import type { Metadata } from 'next';
import { personalInfo } from '@/lib/personal-info';
import { inter } from '@/lib/fonts';
import '@/styles/globals.css';

const description = personalInfo.bio;

export const metadata: Metadata = {
  metadataBase: new URL(personalInfo.siteUrl),
  title: {
    default: `${personalInfo.name} - ${personalInfo.title}`,
    template: `%s | ${personalInfo.name}`,
  },
  description,
  keywords: [
    'AI Researcher',
    'Engineer',
    'Machine Learning',
    'Artificial Intelligence',
    'Human-Agent Interaction',
    'Agent Evaluation',
    'Decision-Making Under Uncertainty',
    'Speech Enhancement',
  ],
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
  publisher: personalInfo.name,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: personalInfo.siteUrl,
    title: `${personalInfo.name} - ${personalInfo.title}`,
    description,
    siteName: personalInfo.name,
  },
  twitter: {
    card: 'summary',
    title: `${personalInfo.name} - ${personalInfo.title}`,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: personalInfo.name,
  jobTitle: personalInfo.title,
  url: personalInfo.siteUrl,
  email: personalInfo.email,
  sameAs: [personalInfo.social.github, personalInfo.social.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} relative min-h-screen bg-background text-text-secondary antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="min-h-screen">{children}</div>
      </body>
    </html>
  );
}
