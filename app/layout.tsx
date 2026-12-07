import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Caçador de Clientes",
  description: "Empresas do Brasil e de Portugal com WhatsApp e Instagram que ainda não têm site",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
