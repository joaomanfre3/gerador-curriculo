// Tipos e dados iniciais do currículo — lógica pura, sem React.

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Education {
  id: string;
  course: string;
  school: string;
  period: string;
}

export interface Resume {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  experiences: Experience[];
  education: Education[];
  skills: string[];
  /** Cor de destaque do currículo (cabeçalho e títulos). */
  accent: string;
}

export const ACCENTS = ["#2563eb", "#0f766e", "#7c3aed", "#b91c1c", "#0f172a", "#c2410c"];

/** Currículo de exemplo — preenche a prévia já na primeira abertura. */
export const SAMPLE_RESUME: Resume = {
  name: "Seu Nome",
  title: "Cargo ou Profissão",
  email: "seu@email.com",
  phone: "(11) 99999-9999",
  location: "Sua Cidade, UF",
  website: "site ou LinkedIn",
  summary:
    "Resumo profissional em 2 a 3 linhas: quem você é, sua experiência e o que busca. Capriche aqui, é a primeira coisa que o recrutador lê.",
  experiences: [
    {
      id: "exp1",
      role: "Cargo",
      company: "Empresa",
      period: "2022 — Atual",
      description: "O que você fez e entregou nessa posição, com resultados quando possível.",
    },
  ],
  education: [
    { id: "edu1", course: "Curso / Graduação", school: "Instituição", period: "2018 — 2022" },
  ],
  skills: ["Habilidade 1", "Habilidade 2", "Habilidade 3"],
  accent: "#2563eb",
};

export function emptyExperience(id: string): Experience {
  return { id, role: "", company: "", period: "", description: "" };
}

export function emptyEducation(id: string): Education {
  return { id, course: "", school: "", period: "" };
}
