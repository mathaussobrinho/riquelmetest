export const profile = {
  name: 'Riquelme Ferreira',
  brand: 'SEC_OPS // PORTFOLIO',
  skills: [
    'Python',
    'Java',
    'HTML',
    'CSS',
    'SQL',
    'AWS',
    'Linux',
    'Docker',
  ] as const,
  links: {
    linkedin: 'https://www.linkedin.com/in/riquelme-ferreira/',
    github: 'https://github.com/Riquelme213',
    whatsapp: 'https://wa.me/5531990614981',
  },
  home: {
    eyebrow: 'Cyber Security · Backend · Infra',
    titleLead: 'Proteção e código com propósito:',
    titleHighlight: 'do hardening à entrega segura.',
    image: '/Portfolio3.png',
    imageAlt: 'Retrato ilustrado de Riquelme Ferreira',
  },
  about: {
    eyebrow: 'Perfil & objetivos',
  },
  certificates: {
    eyebrow: 'Credenciais & aprendizado contínuo',
    titleLead: 'Cursos e',
    titleHighlight: 'certificados',
    intro: `Uma seleção da minha formação — da base em desenvolvimento à trilha Oracle Next Education (ONE).
Em paralelo, aprofundo Python, Java, SQL, AWS, Linux e Docker com foco em segurança da informação.`,
    items: [
      {
        id: 'proz' as const,
        image: '/proz.png',
        imageAlt: 'Logo Proz Educação',
        meta: 'PROZ Educação · mar/2024 – mai/2026 · Cursando',
        bullets: [
          'Soft skills e empreendedorismo',
          'Lógica de programação, front-end e back-end',
          'Python, banco de dados, HTML, CSS, JavaScript, frameworks',
        ],
      },
      {
        id: 'alura' as const,
        image: '/alura.jpg',
        imageAlt: 'Logo Alura',
        meta: 'jun/2024 – fev/2025',
        sub: 'Destaques da trilha:',
        bullets: [
          'Java: listas e coleções; orientação a objetos; criando aplicações',
          'HTML e CSS: ambientes, responsividade e publicação de projetos',
          'Lógica em JavaScript; Git e GitHub',
          'Formação em Programação T7 – ONE (HTML/CSS)',
          'ChatGPT e técnicas de autodesenvolvimento',
        ],
      },
      {
        id: 'sos' as const,
        image: '/sos.png',
        imageAlt: 'Logo SOS Tecnologia e Educação',
        meta: 'SOS Tecnologia e Educação · out/2023',
        bullets: ['Excel, Word, PowerPoint', 'Microsoft Power BI'],
      },
    ],
    stackCard: {
      title: 'Stack em evolução',
      subtitle: '(Cyber Security)',
      body: 'Ferramentas e temas que estou consolidando para atuar em segurança e infraestrutura:',
    },
  },
} as const
