import { NextRequest, NextResponse } from 'next/server';

// Prevent draft previews from reading or altering production data or sending messages.
export function proxy(request: NextRequest) {
  const preview = process.env.NEXT_PUBLIC_PORTFOLIO_PREVIEW === 'true' ||
    process.env.VERCEL_ENV === 'preview' ||
    process.env.VERCEL_GIT_COMMIT_REF === 'oficina-ia/portfolio-java-20261222';

  if (!preview) return NextResponse.next();

  return NextResponse.json(
    { error: 'Prévia isolada: operações de dados e envio de mensagens desativados.' },
    { status: 403, headers: { 'Cache-Control': 'no-store' } }
  );
}

export const config = { matcher: '/api/:path*' };
