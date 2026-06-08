"use client";

import { Mail, MapPin, Phone, Globe } from "lucide-react";
import type { Resume } from "@/lib/curriculo";

/** O currículo formatado — é exatamente o que vai pra impressão / PDF. */
export function ResumePreview({ resume }: { resume: Resume }) {
  const accent = resume.accent;

  return (
    <div className="print-area mx-auto w-full max-w-[820px] rounded-xl bg-white p-8 shadow-lg sm:p-10">
      {/* Cabeçalho */}
      <header className="border-b-2 pb-4" style={{ borderColor: accent }}>
        <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: accent }}>
          {resume.name || "Seu Nome"}
        </h1>
        {resume.title && <p className="mt-0.5 text-lg text-slate-600">{resume.title}</p>}

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
          {resume.email && (
            <span className="flex items-center gap-1"><Mail size={13} /> {resume.email}</span>
          )}
          {resume.phone && (
            <span className="flex items-center gap-1"><Phone size={13} /> {resume.phone}</span>
          )}
          {resume.location && (
            <span className="flex items-center gap-1"><MapPin size={13} /> {resume.location}</span>
          )}
          {resume.website && (
            <span className="flex items-center gap-1"><Globe size={13} /> {resume.website}</span>
          )}
        </div>
      </header>

      {/* Resumo */}
      {resume.summary && (
        <Section title="Resumo" accent={accent}>
          <p className="text-sm leading-relaxed text-slate-700">{resume.summary}</p>
        </Section>
      )}

      {/* Experiência */}
      {resume.experiences.some((e) => e.role || e.company) && (
        <Section title="Experiência" accent={accent}>
          <div className="flex flex-col gap-3">
            {resume.experiences
              .filter((e) => e.role || e.company)
              .map((e) => (
                <div key={e.id}>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-bold text-slate-800">
                      {e.role}
                      {e.company && <span className="font-medium text-slate-500"> · {e.company}</span>}
                    </h3>
                    {e.period && <span className="shrink-0 text-xs text-slate-500">{e.period}</span>}
                  </div>
                  {e.description && (
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{e.description}</p>
                  )}
                </div>
              ))}
          </div>
        </Section>
      )}

      {/* Formação */}
      {resume.education.some((e) => e.course || e.school) && (
        <Section title="Formação" accent={accent}>
          <div className="flex flex-col gap-2">
            {resume.education
              .filter((e) => e.course || e.school)
              .map((e) => (
                <div key={e.id} className="flex items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-slate-800">
                    {e.course}
                    {e.school && <span className="font-normal text-slate-500"> · {e.school}</span>}
                  </h3>
                  {e.period && <span className="shrink-0 text-xs text-slate-500">{e.period}</span>}
                </div>
              ))}
          </div>
        </Section>
      )}

      {/* Habilidades */}
      {resume.skills.filter(Boolean).length > 0 && (
        <Section title="Habilidades" accent={accent}>
          <div className="flex flex-wrap gap-2">
            {resume.skills.filter(Boolean).map((s, i) => (
              <span
                key={i}
                className="rounded-md px-2.5 py-1 text-sm font-medium"
                style={{ backgroundColor: accent + "18", color: accent }}
              >
                {s}
              </span>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

function Section({
  title,
  accent,
  children,
}: {
  title: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-5">
      <h2 className="mb-2 text-xs font-bold uppercase tracking-widest" style={{ color: accent }}>
        {title}
      </h2>
      {children}
    </section>
  );
}
