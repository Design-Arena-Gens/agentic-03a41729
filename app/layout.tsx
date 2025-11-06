import type { Metadata } from 'next';
import './globals.css';
import { Nav } from '@/components/Nav';

export const metadata: Metadata = {
  title: 'Learn AngularJS & ES6 ? Fun & Practical',
  description: 'Hands-on lessons to learn JavaScript ES6 and AngularJS with playgrounds and quizzes.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <Nav />
        <main className="container py-8">{children}</main>
        <footer className="container py-12 text-center text-sm text-gray-500">Made with ?? for learners. AngularJS + ES6.</footer>
      </body>
    </html>
  );
}
