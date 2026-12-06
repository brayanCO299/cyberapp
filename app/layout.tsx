import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import InstallPWA from '@/components/ui/InstallPWA';
import Sidebar from '@/components/layout/Sidebar';
import ThemeProvider from '@/components/layout/ThemeProvider';
import ByteMascot from '@/components/ui/ByteMascot';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CYBERAPP | Entrenamiento en Ciberseguridad Escolar',
  description: 'Aprende a detectar estafas, phishing y proteger tus cuentas jugando.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'CYBERAPP',
  },
};

export const viewport: Viewport = {
  themeColor: '#020617',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.className} bg-slate-950 text-slate-100 antialiased min-h-screen`}>
        <Sidebar />
        <div className="md:pl-72 min-h-screen flex flex-col">
          <main className="w-full max-w-md md:max-w-none mx-auto min-h-screen bg-slate-950 border-x md:border-x-0 border-slate-800/80 shadow-2xl flex flex-col flex-1">
            <ThemeProvider>
              <InstallPWA />
              {children}
              <ByteMascot />
            </ThemeProvider>
          </main>
        </div>
      </body>
    </html>
  );
}