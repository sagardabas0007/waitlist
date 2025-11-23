import { Martian_Mono } from 'next/font/google';
import './globals.css';

const martianMono = Martian_Mono({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-martian-mono',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={martianMono.variable}>
        {children}
      </body>
    </html>
  );
}