# 📄 Gerador de Currículo

Monte um currículo profissional preenchendo um formulário e veja o resultado **ao vivo**. Escolha a cor, organize suas experiências e **salve em PDF** num clique — tudo no seu navegador, sem cadastro.

![Next.js](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide-000?logo=lucide&logoColor=white)

## O que faz

- **Editor + prévia ao vivo** lado a lado: o que você digita aparece na hora
- Seções de **dados pessoais, resumo, experiências, formação e habilidades**
- **Listas dinâmicas** — adicione e remova experiências e formações à vontade
- **Cor de destaque** selecionável pro currículo
- **Imprimir / Salvar em PDF** — sai só o currículo, ocupando a folha
- **Salva sozinho** no navegador — volta com tudo preenchido
- 100% **responsivo** (no celular, alterna entre editar e prévia)

## Como funciona o PDF

Não usa nenhuma biblioteca de PDF: o botão chama a **impressão do navegador** com um CSS de impressão que esconde a interface e deixa **apenas o currículo** na página. Daí é só escolher "Salvar como PDF". Simples e fiel ao que você vê.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Lucide. Sem banco e sem API — os dados ficam no `localStorage`.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:3000`.

## Deploy

Pronto pra Vercel — importe o repositório, build padrão (`next build`), zero variáveis de ambiente.

---

Feito por [@joaomanfre3](https://github.com/joaomanfre3).
