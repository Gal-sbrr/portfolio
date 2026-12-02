// Todo o conteúdo do portfólio fica aqui.
// Para atualizar textos, habilidades ou projetos, edite apenas este arquivo.

export const perfil = {
  nome: 'Gabriel',
  cargo: 'Desenvolvedor Front-end',
  descricao:
    'Estudante de Análise e Desenvolvimento de Sistemas, construo interfaces com React e sistemas completos que resolvem problemas reais, de leitura de gabaritos por visão computacional a agendamento online.',
  localizacao: 'Matão, SP — Brasil',
  disponibilidade: 'Buscando estágio remoto em desenvolvimento',
  foto: '/foto.jpg', // coloque sua foto em public/foto.jpg
  contatos: {
    github: 'https://github.com/Gal-sbrr',
    email: 'gabriel.sbrr.dev@gmail.com',
  },
}

export const categoriasHabilidades = [
  {
    id: 'frontend',
    titulo: 'Front-end',
    habilidades: [
      { nome: 'JavaScript', detalhe: 'Linguagem principal' },
      { nome: 'TypeScript', detalhe: 'Tipagem em projetos React' },
      { nome: 'React', detalhe: 'Componentes, props e hooks' },
      { nome: 'Tailwind CSS', detalhe: 'Interfaces responsivas' },
      { nome: 'HTML', detalhe: 'Marcação semântica' },
      { nome: 'CSS', detalhe: 'Layout com Flexbox e Grid' },
    ],
  },
  {
    id: 'backend',
    titulo: 'Back-end e dados',
    habilidades: [
      { nome: 'Node.js', detalhe: 'Servidores e scripts' },
      { nome: 'Express', detalhe: 'APIs REST' },
      { nome: 'SQL', detalhe: 'Modelagem e consultas (SQLite)' },
    ],
  },
  {
    id: 'ferramentas',
    titulo: 'Ferramentas',
    habilidades: [
      { nome: 'Git e GitHub', detalhe: 'Versionamento' },
      { nome: 'Vite', detalhe: 'Ambiente de desenvolvimento' },
      { nome: 'Capacitor', detalhe: 'Apps Android com tecnologia web' },
      { nome: 'Linux', detalhe: 'Uso diário e Bash' },
      { nome: 'Vercel e Render', detalhe: 'Deploy de front e back' },
    ],
  },
  {
    id: 'estudando',
    titulo: 'Estudando agora',
    habilidades: [
      { nome: 'C++', detalhe: 'Estruturas de dados' },
      { nome: 'Redes', detalhe: 'Fundamentos e prática' },
      { nome: 'Cibersegurança', detalhe: 'Objetivo de longo prazo' },
    ],
  },
]

export const sobre = {
  paragrafos: [
    'Sou estudante de ADS, com formatura prevista para julho de 2027. Além da faculdade, desenvolvo projetos próprios e tenho trabalhado em portfólio de freelance com landing pages e sistemas completos.',
    'Também administro um pequeno negócio de revenda de gás e água, o que me ensinou a olhar para software a partir do problema de quem usa: prazo, custo e simplicidade.',
  ],
  objetivos: [
    { titulo: 'Agora', texto: 'Conseguir um estágio remoto em desenvolvimento e consolidar meu portfólio freelance.' },
    { titulo: 'Até 2027', texto: 'Concluir a graduação em ADS e ganhar experiência em projetos reais de front-end.' },
    { titulo: 'Depois', texto: 'Aprofundar em redes e cibersegurança, somando essa base ao desenvolvimento web.' },
  ],
  interesses: ['Visão computacional', 'Cibersegurança', 'Redes', 'Linux'],
}

export const projetos = [
  {
    id: 'corretor',
    titulo: 'Corretor de Gabaritos',
    resumo: 'App Android que corrige gabaritos impressos a partir de uma foto.',
    detalhes:
      'Começou como trabalho da faculdade e virou um app completo. O leitor óptico (OMR) foi escrito em JavaScript puro, sem OpenCV: limiarização adaptativa, detecção dos marcadores de canto e correção de perspectiva por homografia. Foi testado em folhas reais, com iluminação ruim. O app é empacotado com Capacitor e imprime folhas padronizadas em A4.',
    tecnologias: ['React', 'Capacitor', 'Tailwind CSS', 'JavaScript'],
    link: null, // ex.: 'https://github.com/Gal-sbrr/nome-do-repo'
  },
  {
    id: 'uniao',
    titulo: 'União Barbearia',
    resumo: 'Sistema de agendamento online com verificação de conflito de horários.',
    detalhes:
      'Projeto full-stack: front-end em React com Tailwind e back-end em Node/Express com SQLite. O servidor impede dois agendamentos no mesmo horário. O front-end foi publicado na Vercel e a API na Render.',
    tecnologias: ['React', 'Node.js', 'Express', 'SQLite'],
    link: null,
  },
  {
    id: 'ambar',
    titulo: 'Âmbar — Clínica & Atelier Pet',
    resumo: 'Landing page para um pet shop, responsiva e publicada na web.',
    detalhes:
      'Página de apresentação feita com React 18, Vite e Tailwind CSS v4, com foco em identidade visual própria e boa leitura no celular. Publicada na Vercel.',
    tecnologias: ['React', 'Vite', 'Tailwind CSS'],
    link: null,
  },
  {
    id: 'nexo',
    titulo: 'Nexo — Automação de Fluxos',
    resumo: 'Landing page para um produto SaaS fictício de automação.',
    detalhes:
      'Exercício de comunicação de produto: hierarquia de conteúdo, seções de benefícios e chamada para ação. Feita com React, Vite e Tailwind CSS v4, publicada na Vercel.',
    tecnologias: ['React', 'Vite', 'Tailwind CSS'],
    link: null,
  },
]
