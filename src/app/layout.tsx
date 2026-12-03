import Script from 'next/script';
import Providers from '@/components/Providers/Providers';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import HtmlLangUpdater from '@/components/HtmlLangUpdater';
import {
  BRAND_NAME,
  PROFESSIONAL_NAME,
  PROFILE_LINKS,
  SITE_URL,
} from '@/config/profile';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
});

const TITLE =
  'Arthur Moreira Ramos | Front-End Developer | React.js, Next.js & TypeScript';
const DESCRIPTION =
  'Arthur Moreira Ramos, Front-End Developer working with React.js, Next.js and TypeScript, with full stack experience in Node.js, PostgreSQL, REST APIs and SaaS products.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Front-End Developer',
    'Desenvolvedor Front-End',
    'React.js',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Full Stack',
    'Node.js',
    'PostgreSQL',
    'REST APIs',
    'SaaS',
    PROFESSIONAL_NAME,
  ],
  authors: [{ name: PROFESSIONAL_NAME, url: SITE_URL }],
  creator: PROFESSIONAL_NAME,
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/logo.png', type: 'image/png' },
    ],
    apple: '/logo.png',
  },
  openGraph: {
    title: `${PROFESSIONAL_NAME} | Front-End Developer`,
    description: DESCRIPTION,
    type: 'profile',
    url: SITE_URL,
    locale: 'pt_BR',
    alternateLocale: ['en_US', 'es_ES', 'fr_FR', 'ru_RU'],
    siteName: BRAND_NAME,
  },
  twitter: {
    card: 'summary',
    title: `${PROFESSIONAL_NAME} | Front-End Developer`,
    description: DESCRIPTION,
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
  name: PROFESSIONAL_NAME,
  jobTitle: 'Front-End Developer',
  description: DESCRIPTION,
  url: SITE_URL,
  sameAs: [PROFILE_LINKS.linkedin, PROFILE_LINKS.github],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'FATEC Mogi das Cruzes',
  },
  knowsLanguage: ['pt-BR', 'en'],
  knowsAbout: [
    'Front-End Development',
    'React.js',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Full Stack Development',
    'Node.js',
    'PostgreSQL',
    'REST APIs',
    'SaaS',
  ],
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="pt" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${plusJakarta.variable} ${plusJakarta.className}`}>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                
                let savedConsent = 'denied';
                try {
                  const consent = localStorage.getItem('@Portfolio:cookie-consent');
                  if (consent === 'granted') {
                    savedConsent = 'granted';
                  }
                } catch (e) {}

                gtag('consent', 'default', {
                  'analytics_storage': savedConsent
                });

                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
              `}
            </Script>
          </>
        )}
        <HtmlLangUpdater />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
};

export default RootLayout;

