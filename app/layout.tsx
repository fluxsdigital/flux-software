import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flux Soluções Digitais | Automação e sistemas para empresas",
  description:
    "Automação de atendimento, vendas e operação, integrações e sistemas sob medida para empresas crescerem com menos retrabalho. Diagnóstico inicial gratuito.",
  icons: { icon: "/icon.png", shortcut: "/favicon.ico" },
  openGraph: {
    title: "Flux Soluções Digitais | Automação e sistemas para empresas",
    description:
      "Menos trabalho manual, mais organização e controle para sua empresa crescer. Conheça o diagnóstico inicial gratuito.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
