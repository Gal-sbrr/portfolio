# Portfólio Pessoal

Página de portfólio desenvolvida com React e Vite como trabalho da faculdade. Apresenta quem sou, minhas habilidades, meus objetivos e alguns dos projetos que desenvolvi.

## Tecnologias

- React 18
- Vite
- CSS puro (variáveis CSS, Grid e Flexbox)

## Conceitos aplicados

- **Componentes**: a página é dividida em componentes reutilizáveis (`Header`, `Hero`, `Skills`, `About`, `Projects`, `Footer`, além de `SkillCard`, `ProjectCard`, `SectionTitle` e `Avatar`).
- **Props**: os dados são passados dos componentes pais para os filhos (por exemplo, `Projects` entrega cada `projeto` para o `ProjectCard`).
- **useState**: usado em quatro funcionalidades interativas:
  - abas de categorias na seção de habilidades (`Skills`);
  - exibição dos detalhes de cada projeto (`ProjectCard`);
  - menu aberto/fechado no celular (`Header`);
  - fallback da foto de perfil caso a imagem não exista (`Avatar`).
- **Renderização de listas** com `map` e `key`.

## Estrutura

```
src/
  components/    componentes da interface
  data/dados.js  conteúdo do portfólio (textos, habilidades, projetos)
  App.jsx        composição da página
  main.jsx       ponto de entrada
  styles.css     estilização
public/
  foto.jpg       foto de perfil (adicione a sua)
```

## Como rodar

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Personalização

Todo o conteúdo está em `src/data/dados.js`. Para trocar a foto, coloque uma imagem em `public/foto.jpg`.
