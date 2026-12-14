# Pereira & Andrade: landing page
 
Landing page para um escritório de Direito Previdenciário em Recife (PE).
 
## Tecnologias
 
- Next.js 16 (App Router)
- React 19
- TypeScript (strict)
- Tailwind CSS 3.4
- Framer Motion e Lucide React
 
## Como rodar
 
Requer Node.js 20.9 ou superior.
 
```bash
npm install
cp .env.example .env.local   # defina NEXT_PUBLIC_SITE_URL
npm run dev                  # http://localhost:3000
```
 
| Script | O que faz |
| --- | --- |
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run start` | Executa o build gerado |
| `npm run lint` | Verifica o código com ESLint |
| `npm run typecheck` | Verifica os tipos |
| `npm run format` | Formata o código com Prettier |
 
## Estrutura
 
```
src/
  app/          rotas, layout e SEO
  components/   ui, layout e sections
  features/     benefícios e perguntas frequentes
  content/      textos das seções
  services/     link do WhatsApp e dados estruturados
  config/       dados do site, navegação e fontes
  hooks/        hooks reutilizáveis
  lib/          utilitários
  types/        tipos globais
```
 
## Destaques
 
- Server Components por padrão, com Client Components só onde há interação.
- Conteúdo separado dos componentes, em arquivos tipados.
- SEO com sitemap, robots, Open Graph e JSON-LD.
- Acessibilidade: HTML semântico, navegação por teclado, foco controlado no diálogo e suporte a `prefers-reduced-motion`.
 
## Manutenção
 
Salário mínimo e limites de renda ficam em `src/features/benefits/data/legal-values.ts`. Atualize os valores e o campo `lastUpdated` todo mês de janeiro.
 