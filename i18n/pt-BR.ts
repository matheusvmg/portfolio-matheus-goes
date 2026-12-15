import { TranslationContent } from './types';

export const ptBR: TranslationContent = {
  navbar: {
    projects: 'Projetos',
    about: 'Sobre',
    career: 'Carreira',
    contact: 'Contato',
  },
  hero: {
    subtitle: 'Engenharia de Software Full-stack & Mobile',
    headingLine1: 'Desenvolvendo soluções',
    headingHighlight: 'robustas e escaláveis',
    headingLine2: 'do Front ao Back-end.',
    ctaPortfolio: 'Explorar Portfólio',
    ctaContact: 'Iniciar Projeto',
    ctaDownloadCV: 'Baixar Currículo',
  },
  about: {
    sectionTitle: 'Engenharia de Software',
    heading: 'Transformando Complexidade em Soluções Escaláveis.',
    description:
      'Engenheiro de Software com mais de 5 anos de experiência no desenvolvimento de aplicações web e mobile. Atuei em projetos de grande escala para empresas como Claro e GM Financial, participando da definição de arquitetura, modernização de sistemas, criação de Design Systems e liderança técnica. Possuo sólida experiência com React, React Native, Node.js, TypeScript e Swift, sempre com foco em qualidade, escalabilidade e boas práticas de engenharia.',
    experienceYears: '05+',
    experienceYearsText: 'Anos de Experiência',
    experienceYearsDescription:
      'Expertise em React Native, iOS nativo, React.js, Node.js e TypeScript. Foco em arquitetura de software e design systems enterprise.',
    usersImpacted: '10M+',
    usersImpactedText: 'Usuários Impactados',
    usersImpactedDescription:
      'Aplicações mobile e web utilizadas por milhões de usuários em projetos para GM Financial e Claro Brasil.',
  },
  experience: {
    sectionTitle: 'Trajetória de Carreira',
    heading: 'Experiência Profissional',
  },
  certifications: {
    sectionTitle: 'Diferencial',
    heading: 'Certificações',
  },
  portfolio: {
    sectionTitle: 'Seleção Curada',
    heading: 'Projetos em Destaque',
  },
  footer: {
    heading1: 'Vamos construir',
    headingHighlight: 'grande projeto.',
    heading2: 'seu próximo',
    cvLabel: 'Currículo',
    copyright: '© 2026 MATHEUS GÓES. TODOS OS DIREITOS RESERVADOS.',
    backToTop: 'Voltar ao topo',
  },
  experienceData: [
    {
      year: 'Ago 2026 — Atual',
      role: 'Engenheiro de Software Sênior',
      company: 'UltraCon Consultoria - Claro S.A.',
      location: 'São Paulo, Brazil · Remote',
      description:
        'Atuação na plataforma Minha Claro, da Claro S.A.',
      bulletPoints: [
        'Desenvolvimento fullstack com Node.js, TypeScript, React e GraphQL, com responsabilidade ponta a ponta pelas funcionalidades',
        'Migração de serviços e funcionalidades legados para uma arquitetura unificada, reduzindo duplicação e custo de manutenção',
        'Backend construído sobre microsserviços por domínio, integrados por GraphQL federado',
        'Evolução da camada de API federada, consolidando dados de vários serviços em um único contrato para os times de frontend',
      ],
      skills: [
        'Node.js',
        'TypeScript',
        'React.js',
        'GraphQL',
        'Microservices',
        'Federated GraphQL',
      ],
    },
    {
      year: 'Mar 2025 — Jul 2026',
      role: 'Engenheiro de Software Sênior',
      company: 'Accurate Software - GM Financial',
      location: 'São Paulo, Brazil · Remote',
      description:
        'Atuação no desenvolvimento e evolução de uma plataforma de financiamento automotivo de alta escala para a GM Financial',
      bulletPoints: [
        'Desenvolvimento do Design System da aplicação, promovendo padronização, reutilização de componentes e maior produtividade do time',
        'Liderança da atualização da plataforma de Node.js 14 para Node.js 22, modernizando a stack tecnológica e reduzindo riscos de manutenção',
        'Padronização do projeto e documentação de Arquitetura de software',
        'Condução de refinamentos técnicos e definição de histórias de usuário em conjunto com equipes multidisciplinares',
        'Refatoração e unificação de módulo antigos com atualização do build system melhorando a performance da aplicação',
      ],
      skills: [
        'React.js',
        'Redux',
        'Node.js',
        'Redux Thunk',
        'Software Design',
        'Kanban',
      ],
    },
    {
      year: 'Jan 2025 — Mar 2025',
      role: 'Engenheiro de Software Mobile Sênior',
      company: 'Accurate Software',
      location: 'São Paulo, Brazil · Remote',
      description:
        'Arquitetura de soluções e desenvolvimento de aplicativos de alta escalabilidade como Platform Engineering',
      bulletPoints: [
        'Desenvolvimento de boilerplates reutilizáveis que reduziram significativamente o tempo de criação de novos projetos mobile',
        'Participação ativa nas decisões arquiteturais da solução',
      ],
      skills: [
        'Software Architecture',
        'React Native',
        'React.js',
        'Software Design',
        'TypeScript',
        'iOS',
        'Android',
        'Mobile Enterprise',
      ],
    },
    {
      year: 'Nov 2023 — Jan 2025',
      role: 'Engenheiro de Software Mobile Sênior',
      company: 'Accurate Software - Claro Brasil',
      location: 'São Paulo, Brazil · Remote',
      description:
        'Desenvolvimento do aplicativo Minha Claro Móvel com foco na refatoração e migração de um aplicativo nativo para um aplicativo cross-platform',
      bulletPoints: [
        'Refatoração de módulos críticos, reduzindo débito técnico e melhorando desempenho e manutenibilidade da aplicação',
        'Migração de um app nativo iOS para um app híbrido utilizando React Native',
        'Documentação e melhoria de processos do time de desenvolvimento (Code review, Onboarding)',
      ],
      skills: [
        'React Native',
        'Android',
        'iOS',
        'GraphQL',
        'React.js',
        'Redux',
        'TypeScript',
      ],
    },
    {
      year: 'Nov 2021 — Fev 2024',
      role: 'iOS Developer',
      company: 'Accurate Software - Claro Brasil',
      location: 'São Paulo, Brazil',
      description:
        'Desenvolvimento mobile nativo iOS para Claro S.A, que ajuda os clientes a obterem todas as informações necessárias sobre seus produtos da Claro, além de ajudar com problemas técnicos (suporte digital pelo App)',
      bulletPoints: [
        'Criação da biblioteca para iOS no Design System da empresa',
        'Desenvolvimento do aplicativo para Apple Watch utilizando SwiftUI',
        'Liderança do time iOS com foco em passagem de conhecimento, discussões sobre arquitetura e desenvolvimento do projeto',
        'Suporte e melhorias na entrega contínua através de pipelines de desenvolvimento',
      ],
      skills: [
        'watchOS',
        'Swift (Programming Language)',
        'Object-Oriented Programming (OOP)',
        'iOS',
        'design system',
        'UIKit',
        'SwiftUI',
        'Agile Methodologies',
      ],
    },
    {
      year: 'Out 2020 — Nov 2021',
      role: 'Desenvolvedor de Software',
      company: 'Accurate Software',
      location: 'São Paulo, Brasil · Remote',
      description:
        'Desenvolvimento de aplicações Frontend como desenvolvedor de software, trabalhando com múltiplos times, construindo projetos importantes e de grande escala',
      bulletPoints: [
        'Desenvolvimento Frontend com Next.js com foco em otimização de desempenho e suporte a SEO',
        'Desenvolvimento e melhorias técnicas no projeto',
        'Correção de incidentes/BUGS e monitoramento',
      ],
      skills: ['React.js', 'CSS', 'Next.js', 'Vue.js'],
    },
  ],
  projectData: [
    {
      title: 'RelatoEDU AI',
      category: 'Micro SaaS · IA',
      description: 'Assistente de IA que transforma observações de professores da Educação Infantil em relatórios pedagógicos alinhados à BNCC.',
    },
    {
      title: 'Recibify',
      category: 'App iOS',
      description: 'Transforma comprovantes (Pix, boleto, cartão, nota fiscal) em controle de gastos, com leitura 100% no aparelho.',
    },
    {
      title: 'Ninar',
      category: 'App iOS',
      description: 'Registra a rotina do bebê por voz ou toque em até 3 segundos, com resumos por IA no aparelho e privacidade total.',
    },
    {
      title: 'Mondrian iOS Design System',
      category: 'Design System',
      description: '',
    },
  ],
  certificationData: [
    {
      title: 'Developing Secure Software',
      category: 'Security',
      description:
        'Certificação que abrange os fundamentos de desenvolvimento seguro de software, incluindo identificação de vulnerabilidades, boas práticas de codificação segura e implementação de controles de segurança no ciclo de vida do desenvolvimento.',
    },
    {
      title: 'JavaScript (Intermediate)',
      category: 'Programming Language',
      description:
        'Certificação HackerRank que valida habilidades avançadas em JavaScript, incluindo conceitos como assincronismo, closures, protótipos, manipulação do DOM e algoritmos fundamentais.',
    },
    {
      title: 'EFSET English Certificate (B2 Upper Intermediate)',
      category: 'Language',
      description:
        'Certificação EF SET que comprova proficiência em inglês no nível B2 (Upper Intermediate) de acordo com o Quadro Europeu Comum de Referência para Línguas (CEFR), validando capacidade de comunicação em contextos profissionais e acadêmicos.',
    },
    {
      title: 'Scrum Fundamentals Certified (SFC)',
      category: 'Agile Methodology',
      description:
        'Certificação SCRUMstudy que atesta o conhecimento dos fundamentos do framework Scrum, incluindo papéis, eventos, artefatos e princípios ágeis para gerenciamento eficaz de projetos.',
    },
  ],
};
