import "./globals.css";
import ClientShell from '@/components/ClientShell';

const SITE_URL = 'https://www.educacaofinanceiram2.beieducacaopedagogico.com';
const TITULO = 'BEĨ Educação — Formação Aprendendo a Lidar com Dinheiro, Módulo 2';
const DESCRICAO = 'Aprendizagem Baseada em Projetos aplicada à educação financeira: o passo a passo de elaboração e as ferramentas SMART e 5W2H para planejar metas e ações.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITULO,
  description: DESCRICAO,
  openGraph: {
    title: TITULO,
    description: DESCRICAO,
    url: SITE_URL,
    siteName: 'BEĨ Educação',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITULO,
    description: DESCRICAO,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <ClientShell>
          {children}
        </ClientShell>
      </body>
    </html>
  );
}
