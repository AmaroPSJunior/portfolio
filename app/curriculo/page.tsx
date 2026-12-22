'use client';

import { RESUME_DATA } from '@/data/constants';

export default function CurriculoPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl bg-white px-6 py-8 text-slate-900 sm:px-10 print:max-w-none print:p-0">
      <nav aria-label="Ações do currículo" className="mb-8 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <a href="/#hero" className="rounded border border-slate-300 px-4 py-2 font-semibold text-slate-800 focus-visible:outline focus-visible:outline-2">
          Voltar ao portfólio
        </a>
        <button type="button" onClick={() => window.print()} className="rounded bg-slate-900 px-4 py-2 font-semibold text-white focus-visible:outline focus-visible:outline-2">
          Imprimir / salvar PDF
        </button>
      </nav>
      <header className="border-b-2 border-slate-800 pb-4">
        <h1 className="text-2xl font-bold sm:text-3xl">{RESUME_DATA.name}</h1>
        <p className="mt-2 text-lg font-semibold">{RESUME_DATA.title}</p>
        <p className="text-sm text-slate-700">{RESUME_DATA.focus}</p>
        <p className="mt-3 text-sm">{RESUME_DATA.address} · <a className="underline" href={`mailto:${RESUME_DATA.email}`}>{RESUME_DATA.email}</a></p>
        <p className="mt-1 break-all text-sm">
          <a className="underline" href={RESUME_DATA.linkedin}>{RESUME_DATA.linkedinDisplay}</a>
          {' · '}
          <a className="underline" href={RESUME_DATA.github}>{RESUME_DATA.githubDisplay}</a>
        </p>
      </header>

      <section className="mt-5">
        <h2 className="text-base font-bold uppercase tracking-wide">Perfil profissional</h2>
        <p className="mt-2 text-sm leading-relaxed">{RESUME_DATA.summary}</p>
      </section>

      <section className="mt-5">
        <h2 className="text-base font-bold uppercase tracking-wide">Competências</h2>
        <p className="mt-2 text-sm leading-relaxed"><strong>Stack profissional:</strong> {RESUME_DATA.skills.languagesAndFrameworks.join(', ')}.</p>
        <p className="mt-1 text-sm leading-relaxed"><strong>Bancos de dados e ferramentas:</strong> {RESUME_DATA.skills.databasesAndTools.join(', ')}.</p>
        <p className="mt-1 text-sm leading-relaxed"><strong>Experiência anterior:</strong> {RESUME_DATA.skills.previousExperience.join(', ')}.</p>
        <p className="mt-1 text-sm leading-relaxed"><strong>Projetos pessoais:</strong> {RESUME_DATA.skills.personalProjects.join(', ')}.</p>
        <p className="mt-1 text-sm leading-relaxed"><strong>Idioma:</strong> {RESUME_DATA.english}.</p>
      </section>

      <section className="mt-5">
        <h2 className="text-base font-bold uppercase tracking-wide">Experiência profissional</h2>
        {RESUME_DATA.experiences.map((entry) => (
          <article key={entry.company} className="mt-3 break-inside-avoid">
            <h3 className="font-semibold">{entry.role} — {entry.company}</h3>
            <p className="text-sm text-slate-700">{entry.period} | {entry.location}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
              {entry.highlights.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </section>

      <section className="mt-5">
        <h2 className="text-base font-bold uppercase tracking-wide">Formação</h2>
        {RESUME_DATA.education.map((item) => (
          <p key={item.degree} className="mt-2 text-sm">
            <strong>{item.degree}</strong> — {item.institution}{item.period ? ` | ${item.period}` : ''}
          </p>
        ))}
      </section>
    </main>
  );
}
