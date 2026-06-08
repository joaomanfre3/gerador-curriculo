"use client";

import { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import {
  type Resume,
  ACCENTS,
  emptyEducation,
  emptyExperience,
} from "@/lib/curriculo";

interface ResumeFormProps {
  resume: Resume;
  update: (patch: Partial<Resume>) => void;
}

const input =
  "w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm outline-none transition focus:border-slate-400";

export function ResumeForm({ resume, update }: ResumeFormProps) {
  const [skill, setSkill] = useState("");

  function addSkill() {
    const s = skill.trim();
    if (s) update({ skills: [...resume.skills, s] });
    setSkill("");
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Cor de destaque */}
      <Block title="Cor do currículo">
        <div className="flex gap-2">
          {ACCENTS.map((c) => (
            <button
              key={c}
              onClick={() => update({ accent: c })}
              aria-label={`Cor ${c}`}
              className="h-8 w-8 rounded-full transition"
              style={{ backgroundColor: c, boxShadow: resume.accent === c ? `0 0 0 2px white, 0 0 0 4px ${c}` : undefined }}
            />
          ))}
        </div>
      </Block>

      {/* Dados pessoais */}
      <Block title="Dados pessoais">
        <div className="grid grid-cols-2 gap-2">
          <input className={`${input} col-span-2`} placeholder="Nome completo" value={resume.name} onChange={(e) => update({ name: e.target.value })} />
          <input className={`${input} col-span-2`} placeholder="Cargo ou profissão" value={resume.title} onChange={(e) => update({ title: e.target.value })} />
          <input className={input} placeholder="E-mail" value={resume.email} onChange={(e) => update({ email: e.target.value })} />
          <input className={input} placeholder="Telefone" value={resume.phone} onChange={(e) => update({ phone: e.target.value })} />
          <input className={input} placeholder="Cidade, UF" value={resume.location} onChange={(e) => update({ location: e.target.value })} />
          <input className={input} placeholder="Site / LinkedIn" value={resume.website} onChange={(e) => update({ website: e.target.value })} />
        </div>
      </Block>

      {/* Resumo */}
      <Block title="Resumo profissional">
        <textarea
          className={`${input} resize-none`}
          rows={3}
          placeholder="2 a 3 linhas sobre você"
          value={resume.summary}
          onChange={(e) => update({ summary: e.target.value })}
        />
      </Block>

      {/* Experiências */}
      <Block
        title="Experiência"
        onAdd={() => update({ experiences: [...resume.experiences, emptyExperience(crypto.randomUUID())] })}
      >
        <div className="flex flex-col gap-3">
          {resume.experiences.map((exp) => (
            <ItemCard key={exp.id} onRemove={() => update({ experiences: resume.experiences.filter((x) => x.id !== exp.id) })}>
              <div className="grid grid-cols-2 gap-2">
                <input className={input} placeholder="Cargo" value={exp.role} onChange={(e) => updateItem("experiences", exp.id, { role: e.target.value })} />
                <input className={input} placeholder="Empresa" value={exp.company} onChange={(e) => updateItem("experiences", exp.id, { company: e.target.value })} />
                <input className={`${input} col-span-2`} placeholder="Período (ex.: 2022 — Atual)" value={exp.period} onChange={(e) => updateItem("experiences", exp.id, { period: e.target.value })} />
                <textarea className={`${input} col-span-2 resize-none`} rows={2} placeholder="O que você fez / entregou" value={exp.description} onChange={(e) => updateItem("experiences", exp.id, { description: e.target.value })} />
              </div>
            </ItemCard>
          ))}
        </div>
      </Block>

      {/* Formação */}
      <Block
        title="Formação"
        onAdd={() => update({ education: [...resume.education, emptyEducation(crypto.randomUUID())] })}
      >
        <div className="flex flex-col gap-3">
          {resume.education.map((edu) => (
            <ItemCard key={edu.id} onRemove={() => update({ education: resume.education.filter((x) => x.id !== edu.id) })}>
              <div className="grid grid-cols-2 gap-2">
                <input className={`${input} col-span-2`} placeholder="Curso / Graduação" value={edu.course} onChange={(e) => updateItem("education", edu.id, { course: e.target.value })} />
                <input className={input} placeholder="Instituição" value={edu.school} onChange={(e) => updateItem("education", edu.id, { school: e.target.value })} />
                <input className={input} placeholder="Período" value={edu.period} onChange={(e) => updateItem("education", edu.id, { period: e.target.value })} />
              </div>
            </ItemCard>
          ))}
        </div>
      </Block>

      {/* Habilidades */}
      <Block title="Habilidades">
        <div className="mb-2 flex flex-wrap gap-2">
          {resume.skills.map((s, i) => (
            <span key={i} className="flex items-center gap-1 rounded-md bg-black/5 px-2 py-1 text-sm">
              {s}
              <button onClick={() => update({ skills: resume.skills.filter((_, j) => j !== i) })} aria-label={`Remover ${s}`}>
                <X size={13} className="text-ink/40 hover:text-red-500" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            className={input}
            placeholder="Adicionar habilidade"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
          />
          <button onClick={addSkill} className="shrink-0 rounded-lg bg-slate-700 px-3 text-sm font-semibold text-white">
            Add
          </button>
        </div>
      </Block>
    </div>
  );

  // Atualiza um item de uma lista (experiences/education) pelo id.
  function updateItem(
    listKey: "experiences" | "education",
    id: string,
    patch: Record<string, string>,
  ) {
    const list = resume[listKey].map((item) => (item.id === id ? { ...item, ...patch } : item));
    update({ [listKey]: list } as Partial<Resume>);
  }
}

function Block({
  title,
  onAdd,
  children,
}: {
  title: string;
  onAdd?: () => void;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider text-ink/50">{title}</h2>
        {onAdd && (
          <button onClick={onAdd} className="flex items-center gap-1 text-xs font-semibold text-slate-600 transition hover:text-slate-900">
            <Plus size={14} /> Adicionar
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

function ItemCard({ onRemove, children }: { onRemove: () => void; children: React.ReactNode }) {
  return (
    <div className="relative rounded-xl bg-black/[0.03] p-3">
      <button
        onClick={onRemove}
        aria-label="Remover"
        className="absolute right-2 top-2 text-ink/30 transition hover:text-red-500"
      >
        <Trash2 size={15} />
      </button>
      {children}
    </div>
  );
}
