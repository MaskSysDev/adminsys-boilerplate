import { Geist, Geist_Mono } from "next/font/google";

/**
 * Configuração da fonte Geist Sans para uso no Next.js.
 * Define a variável CSS para a fonte e os subconjuntos de caracteres.
 */
export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/**
 * Configuração da fonte Geist Mono para uso no Next.js.
 * Define a variável CSS para a fonte e os subconjuntos de caracteres.
 */
export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
