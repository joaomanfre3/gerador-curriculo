import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Gerador de Currículo",
  description:
    "Monte seu currículo profissional preenchendo um formulário e veja o resultado ao vivo. Escolha a cor, e imprima ou salve em PDF. Tudo no seu navegador.",
  applicationName: "Gerador de Currículo",
  openGraph: {
    title: "Gerador de Currículo",
    description: "Monte seu currículo ao vivo e salve em PDF. Sem cadastro.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#334155",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
