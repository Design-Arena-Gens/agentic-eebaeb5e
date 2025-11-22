import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Automatisation Réseaux Sociaux - Stratégie Vidéo 30 Jours",
  description: "Planifiez et automatisez vos publications vidéo sur TikTok, YouTube, Instagram avec une stratégie optimisée",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}
