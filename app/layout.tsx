import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: 'Amaro Pedro da Silva Junior | Desenvolvedor Java e Full Stack',
  description: 'Portfólio profissional de Amaro Pedro da Silva Junior. Java, Spring Boot, APIs REST, microsserviços e sustentação de sistemas em produção de e-commerce e ERP.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500 selection:text-slate-950" suppressHydrationWarning>
        {process.env.NEXT_PUBLIC_PORTFOLIO_PREVIEW !== 'true' && <>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-TY1D31838G"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-TY1D31838G');
          `}
        </Script>
        </>}
        {process.env.NEXT_PUBLIC_PORTFOLIO_PREVIEW === 'true' && (
          <aside role="status" className="bg-amber-100 px-4 py-3 text-center text-sm font-semibold text-amber-950 print:hidden">
            Prévia isolada para aprovação. Dados, operações administrativas e envio de mensagens estão desativados.
          </aside>
        )}
        {children}
      </body>
    </html>
  );
}
