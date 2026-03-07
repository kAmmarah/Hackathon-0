import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AIChatWidget } from '@/components/AIChatWidget';

export const metadata: Metadata = {
  title: 'Personal AI Employee Hackathon | Digital FTEs 2026',
  description:
    'Your life and business on autopilot. Local-first, agent-driven, human-in-the-loop. Building Autonomous Digital FTEs.',
  keywords: ['AI', 'hackathon', 'digital FTE', 'autonomous agents', 'automation'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <AIChatWidget />
      </body>
    </html>
  );
}
