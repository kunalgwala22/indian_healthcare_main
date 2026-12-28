import './globals.css';

export const metadata = {
  title: 'Indian Healthcare At Home',
  description: 'Starter application',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
