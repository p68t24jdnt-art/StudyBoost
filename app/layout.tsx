import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'StudyBoost — Învață mai smart', description: 'Spațiul tău de studiu pentru facultate.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ro"><body>{children}</body></html>; }
