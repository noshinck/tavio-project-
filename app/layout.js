import './globals.css';

export const metadata = {
  title: 'TAVIO. | NFC Digital Business Card for India',
  description: 'The NFC business card for India\'s professionals. No app. No fumbling. Just tap.',
  keywords: 'NFC business card, digital business card, India, professional networking',
  openGraph: {
    title: 'TAVIO. | One tap. Every impression.',
    description: 'The NFC business card for India\'s professionals.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-cream antialiased">
        {children}
      </body>
    </html>
  );
}
