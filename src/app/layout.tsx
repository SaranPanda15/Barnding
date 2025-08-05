import '../styles/globals.css';
import type { Metadata } from 'next';

// Custom fonts are loaded in globals.css


export const metadata: Metadata = {
  title: 'Branding Services',
  description: 'Professional branding services including brand auditing, brand collaboration, and more.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  
  return (
    <html lang="en">
      
      <body className="font-primary">{children}</body>
    </html>
  );
}