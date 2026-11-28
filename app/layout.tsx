import type { Metadata, Viewport } from 'next';
import { Inter, Lato, Pinyon_Script, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-lato',
  display: 'swap',
});

const pinyonScript = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pinyon',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const APPS_TITLE = 'Apps by Abishek Moses Raj - TimeKeeper, ExpenseKeeper, SurveyKeeper';
const APPS_DESCRIPTION = 'Small web apps by Abishek Moses Raj that keep your data in your own Google Drive: TimeKeeper for hybrid-work attendance, ExpenseKeeper for daily income and expenses, and SurveyKeeper for collecting feedback.';
const SITE_URL = 'https://abishekmosesraj.com';
const OG_IMAGE = `${SITE_URL}/og.png`;
const HEADLINE = 'Senior Python & GenAI Engineer';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `Abishek Moses Raj - ${HEADLINE} | Chennai`,
  description: `${HEADLINE} in tech since 2016. Building a GenAI banking assistant at Thoughtworks with LangGraph and FastAPI. Previously led a team of 5 at Roanuz.`,
  authors: [{ name: 'Abishek Moses Raj' }],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: 'website',
    title: `Abishek Moses Raj - ${HEADLINE}`,
    description: `${HEADLINE} in tech since 2016, building production GenAI with LangGraph and FastAPI.`,
    url: `${SITE_URL}/`,
    siteName: 'Abishek Moses Raj Portfolio',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Abishek Moses Raj - ${HEADLINE}`,
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Abishek Moses Raj - ${HEADLINE}`,
    description: `${HEADLINE} in tech since 2016, building production GenAI with LangGraph and FastAPI.`,
    images: [OG_IMAGE],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
};

// Matches the page background in each theme (--bg-dark in globals.css). The
// theme scripts overwrite both tags when the visitor picks a theme manually.
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
    { media: '(prefers-color-scheme: light)', color: '#F8FAFC' },
  ],
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Abishek Moses Raj',
      jobTitle: HEADLINE,
      description: `${HEADLINE} in tech since 2016, building production GenAI with LangGraph and FastAPI.`,
      url: `${SITE_URL}/`,
      image: OG_IMAGE,
      email: 'mailto:contact@abishekmosesraj.com',
      sameAs: [
        'https://linkedin.com/in/abishekmosesraj',
        'https://github.com/abishekcodes',
      ],
      worksFor: {
        '@type': 'Organization',
        name: 'Thoughtworks',
        url: 'https://thoughtworks.com',
      },
      knowsAbout: [
        'AWS Cloud Architecture',
        'Python Development',
        'FastAPI',
        'LangGraph',
        'AI Agents',
        'DevOps',
        'Team Leadership',
        'Scalable Systems',
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chennai',
        addressCountry: 'India',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Abishek Moses Raj Portfolio',
      url: `${SITE_URL}/`,
      description: `Personal portfolio of Abishek Moses Raj, ${HEADLINE}`,
      author: { '@id': `${SITE_URL}/#person` },
    },
  ],
};

// Runs in the head before first paint. The static export serves one HTML file
// on both hostnames, so the apps subdomain swaps in its own title, description
// and canonical here (idempotent; re-run at DOMContentLoaded in case the
// metadata tags are parsed after this script).
const APPS_HEAD_SCRIPT = `(function(){if(location.hostname!=='app.abishekmosesraj.com')return;document.documentElement.setAttribute('data-apps-pending','');var T=${JSON.stringify(APPS_TITLE)},D=${JSON.stringify(APPS_DESCRIPTION)},C='https://app.abishekmosesraj.com/';function f(){document.title=T;var m=document.querySelector('meta[name="description"]');if(!m){m=document.createElement('meta');m.setAttribute('name','description');document.head.appendChild(m)}m.setAttribute('content',D);var l=document.querySelector('link[rel="canonical"]');if(!l){l=document.createElement('link');l.setAttribute('rel','canonical');document.head.appendChild(l)}l.setAttribute('href',C)}f();document.addEventListener('DOMContentLoaded',f)})();`;

const THEME_SCRIPT = "try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.setAttribute('data-theme',t);var c=t==='light'?'#F8FAFC':'#000000';document.querySelectorAll('meta[name=theme-color]').forEach(function(m){m.setAttribute('content',c)})}catch(e){document.documentElement.setAttribute('data-theme','dark')}document.documentElement.classList.add('js-reveal')";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-theme is written by the inline script below before React hydrates,
    // so the server markup can't match it
    <html lang="en" className={`${inter.variable} ${lato.variable} ${pinyonScript.variable} ${cormorant.variable}`} suppressHydrationWarning>
      <head>
        {/* Pick the theme before first paint (saved choice, else the system
            preference) so a light-mode visitor never sees a dark flash. Also
            flags that JS is running so scroll-reveal can hide content. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />

        {/* The static export pre-renders the portfolio homepage; on the apps
            subdomain, hide it before first paint until the client swaps in the
            apps view (revealed by useIsAppsDomain), and set the apps metadata. */}
        <script dangerouslySetInnerHTML={{ __html: APPS_HEAD_SCRIPT }} />
        <noscript>
          <style>{'html[data-apps-pending] .App{visibility:visible;}'}</style>
        </noscript>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
