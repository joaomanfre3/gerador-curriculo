"use client";

import { useEffect, useState } from "react";
import { Eye, FileText, Pencil, Printer } from "lucide-react";
import { type Resume, SAMPLE_RESUME } from "@/lib/curriculo";
import { ResumeForm } from "@/components/ResumeForm";
import { ResumePreview } from "@/components/ResumePreview";

const STORAGE_KEY = "gerador-curriculo:v1";

export default function Home() {
  const [resume, setResume] = useState<Resume>(SAMPLE_RESUME);
  const [hydrated, setHydrated] = useState(false);
  const [view, setView] = useState<"editar" | "previa">("editar");

  // Carrega o currículo salvo.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setResume({ ...SAMPLE_RESUME, ...JSON.parse(raw) });
    } catch {
      /* localStorage indisponível */
    }
    setHydrated(true);
  }, []);

  // Persiste.
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
    } catch {
      /* ignora */
    }
  }, [resume, hydrated]);

  function update(patch: Partial<Resume>) {
    setResume((prev) => ({ ...prev, ...patch }));
  }

  if (!hydrated) return null;

  return (
    <div className="min-h-dvh">
      {/* Barra superior (não vai pra impressão) */}
      <header className="no-print sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-black/10 bg-shell/90 px-4 py-3 backdrop-blur" style={{ backgroundColor: "color-mix(in srgb, var(--color-shell) 90%, transparent)" }}>
        <div className="flex items-center gap-2">
          <FileText size={22} style={{ color: "var(--color-accent)" }} />
          <h1 className="text-lg font-extrabold tracking-tight">Currículo</h1>
        </div>

        <div className="flex items-center gap-2">
          {/* Alternar editar/prévia (só no mobile) */}
          <div className="flex rounded-lg bg-black/5 p-0.5 lg:hidden">
            <button
              onClick={() => setView("editar")}
              className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-semibold ${view === "editar" ? "bg-white shadow-sm" : "text-ink/50"}`}
            >
              <Pencil size={14} /> Editar
            </button>
            <button
              onClick={() => setView("previa")}
              className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-semibold ${view === "previa" ? "bg-white shadow-sm" : "text-ink/50"}`}
            >
              <Eye size={14} /> Prévia
            </button>
          </div>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold text-white transition active:scale-95"
            style={{ backgroundColor: "var(--color-accent)" }}
          >
            <Printer size={16} /> Imprimir / PDF
          </button>
        </div>
      </header>

      {/* Editor + prévia */}
      <main className="mx-auto grid max-w-6xl gap-6 p-4 lg:grid-cols-2">
        {/* Editor */}
        <div className={`no-print ${view === "editar" ? "block" : "hidden"} lg:block`}>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
            <ResumeForm resume={resume} update={update} />
          </div>
        </div>

        {/* Prévia */}
        <div className={`${view === "previa" ? "block" : "hidden"} lg:block`}>
          <div className="lg:sticky lg:top-20">
            <ResumePreview resume={resume} />
            <p className="no-print mt-3 text-center text-xs text-ink/40">
              No "Imprimir", escolha <strong>Salvar como PDF</strong> pra baixar o currículo.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
