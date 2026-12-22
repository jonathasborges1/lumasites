import type { ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stanza Lourdes | Espaço para eventos em Belo Horizonte",
  description: "Um espaço elegante e versátil em Lourdes, Belo Horizonte, para eventos sociais e corporativos de até 100 pessoas.",
  alternates: { canonical: "/proposta-comercial/stanza" },
  openGraph: {
    title: "Stanza Lourdes | Espaço para eventos",
    description: "Um espaço elegante para encontros que merecem ser lembrados.",
    type: "website",
    images: [{ url: "/stanza/venue/main.png", width: 1600, height: 1000, alt: "Salão principal do Stanza Lourdes" }],
  },
};

export default function StanzaLayout({ children }: { children: ReactNode }) {
  return children;
}
