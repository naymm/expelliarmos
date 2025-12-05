export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  profession: string;
  bio: string;
  location: string;
  skills: string[];
  interests: string[];
  pillars: string[];
  connections: number;
  projects: number;
  compatibility?: number;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  pillar: string;
  members: number;
  image: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  status: 'idea' | 'development' | 'launched';
  author: User;
  collaborators: User[];
  pillar: string;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participant: User;
  lastMessage: string;
  timestamp: string;
  unread: number;
}

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Ana Silva',
    email: 'ana@email.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    profession: 'Designer UX/UI',
    bio: 'Apaixonada por criar experiências digitais memoráveis',
    location: 'Luanda, Angola',
    skills: ['Figma', 'Design Thinking', 'Prototipagem'],
    interests: ['Arte Digital', 'Inovação', 'Tecnologia'],
    pillars: ['arte', 'criatividade'],
    connections: 234,
    projects: 12,
    compatibility: 92
  },
  {
    id: '2',
    name: 'Carlos Mendes',
    email: 'carlos@email.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    profession: 'Empreendedor Tech',
    bio: 'Fundador de 3 startups. Mentor de novos empreendedores.',
    location: 'Benguela, Angola',
    skills: ['Gestão', 'Marketing Digital', 'Vendas'],
    interests: ['Startups', 'Investimentos', 'Networking'],
    pillars: ['empreendedorismo'],
    connections: 567,
    projects: 8,
    compatibility: 88
  },
  {
    id: '3',
    name: 'Maria João',
    email: 'maria@email.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    profession: 'Professora Universitária',
    bio: 'Educadora há 15 anos. Especialista em metodologias ativas.',
    location: 'Luanda, Angola',
    skills: ['Pedagogia', 'E-learning', 'Mentoria'],
    interests: ['Educação', 'Desenvolvimento Pessoal', 'Liderança'],
    pillars: ['educacao'],
    connections: 345,
    projects: 5,
    compatibility: 85
  },
  {
    id: '4',
    name: 'Pedro Nascimento',
    email: 'pedro@email.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    profession: 'Artista Visual',
    bio: 'Artista multidisciplinar explorando identidade angolana',
    location: 'Huambo, Angola',
    skills: ['Pintura', 'Escultura', 'Instalações'],
    interests: ['Arte Contemporânea', 'Cultura', 'História'],
    pillars: ['arte', 'criatividade'],
    connections: 189,
    projects: 15,
    compatibility: 78
  },
  {
    id: '5',
    name: 'Luísa Fernandes',
    email: 'luisa@email.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    profession: 'Product Manager',
    bio: 'Transformando ideias em produtos que impactam milhões',
    location: 'Luanda, Angola',
    skills: ['Agile', 'Data Analysis', 'Strategy'],
    interests: ['Tecnologia', 'Inovação', 'Liderança'],
    pillars: ['empreendedorismo', 'criatividade'],
    connections: 423,
    projects: 9,
    compatibility: 95
  },
  {
    id: '6',
    name: 'João Baptista',
    email: 'joao@email.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    profession: 'Desenvolvedor Full Stack',
    bio: 'Construindo o futuro digital de Angola, uma linha de código por vez',
    location: 'Cabinda, Angola',
    skills: ['React', 'Node.js', 'Python'],
    interests: ['Open Source', 'IA', 'Web3'],
    pillars: ['criatividade', 'educacao'],
    connections: 312,
    projects: 20,
    compatibility: 82
  },
  {
    id: '7',
    name: 'Teresa Almeida',
    email: 'teresa@email.com',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150',
    profession: 'Coach Executiva',
    bio: 'Ajudando líderes a alcançarem seu potencial máximo',
    location: 'Luanda, Angola',
    skills: ['Coaching', 'PNL', 'Comunicação'],
    interests: ['Desenvolvimento Pessoal', 'Liderança', 'Bem-estar'],
    pillars: ['educacao', 'empreendedorismo'],
    connections: 678,
    projects: 3,
    compatibility: 76
  },
  {
    id: '8',
    name: 'Ricardo Santos',
    email: 'ricardo@email.com',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    profession: 'Músico e Produtor',
    bio: 'Produzindo sons que contam histórias angolanas',
    location: 'Luanda, Angola',
    skills: ['Produção Musical', 'Composição', 'Audio Engineering'],
    interests: ['Música', 'Cultura', 'Entretenimento'],
    pillars: ['arte', 'criatividade'],
    connections: 892,
    projects: 25,
    compatibility: 71
  },
  {
    id: '9',
    name: 'Beatriz Costa',
    email: 'beatriz@email.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    profession: 'Arquiteta',
    bio: 'Desenhando espaços que inspiram e transformam vidas',
    location: 'Benguela, Angola',
    skills: ['AutoCAD', 'Design de Interiores', 'Sustentabilidade'],
    interests: ['Arquitetura', 'Urbanismo', 'Arte'],
    pillars: ['arte', 'criatividade'],
    connections: 267,
    projects: 7,
    compatibility: 89
  },
  {
    id: '10',
    name: 'Manuel Domingos',
    email: 'manuel@email.com',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    profession: 'Investidor Anjo',
    bio: 'Investindo no futuro de Angola através de startups inovadoras',
    location: 'Luanda, Angola',
    skills: ['Finanças', 'Estratégia', 'Networking'],
    interests: ['Investimentos', 'Startups', 'Economia'],
    pillars: ['empreendedorismo'],
    connections: 1234,
    projects: 15,
    compatibility: 84
  },
  {
    id: '11',
    name: 'Sofia Neto',
    email: 'sofia@email.com',
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150',
    profession: 'Jornalista Digital',
    bio: 'Contando histórias que importam no mundo digital',
    location: 'Luanda, Angola',
    skills: ['Escrita', 'Vídeo', 'Redes Sociais'],
    interests: ['Media', 'Comunicação', 'Cultura'],
    pillars: ['criatividade', 'educacao'],
    connections: 543,
    projects: 11,
    compatibility: 77
  },
  {
    id: '12',
    name: 'André Ferreira',
    email: 'andre@email.com',
    avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=150',
    profession: 'Chef de Cozinha',
    bio: 'Reinventando a gastronomia angolana para o mundo',
    location: 'Luanda, Angola',
    skills: ['Gastronomia', 'Gestão', 'Criatividade'],
    interests: ['Culinária', 'Cultura', 'Turismo'],
    pillars: ['arte', 'empreendedorismo'],
    connections: 367,
    projects: 4,
    compatibility: 72
  },
  {
    id: '13',
    name: 'Clara Rodrigues',
    email: 'clara@email.com',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150',
    profession: 'Psicóloga Organizacional',
    bio: 'Construindo ambientes de trabalho mais saudáveis e produtivos',
    location: 'Huambo, Angola',
    skills: ['Psicologia', 'RH', 'Treinamento'],
    interests: ['Bem-estar', 'Liderança', 'Cultura Organizacional'],
    pillars: ['educacao'],
    connections: 234,
    projects: 6,
    compatibility: 81
  },
  {
    id: '14',
    name: 'Tiago Lourenço',
    email: 'tiago@email.com',
    avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150',
    profession: 'Fotógrafo',
    bio: 'Capturando a essência de Angola através das lentes',
    location: 'Namibe, Angola',
    skills: ['Fotografia', 'Edição', 'Direção de Arte'],
    interests: ['Fotografia', 'Viagens', 'Natureza'],
    pillars: ['arte', 'criatividade'],
    connections: 445,
    projects: 18,
    compatibility: 86
  },
  {
    id: '15',
    name: 'Inês Cambundo',
    email: 'ines@email.com',
    avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150',
    profession: 'Advogada Empresarial',
    bio: 'Apoiando empreendedores a crescerem com segurança jurídica',
    location: 'Luanda, Angola',
    skills: ['Direito Empresarial', 'Contratos', 'Compliance'],
    interests: ['Empreendedorismo', 'Startups', 'Economia'],
    pillars: ['empreendedorismo'],
    connections: 567,
    projects: 2,
    compatibility: 73
  },
  {
    id: '16',
    name: 'Paulo Miguel',
    email: 'paulo@email.com',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150',
    profession: 'Data Scientist',
    bio: 'Transformando dados em insights acionáveis',
    location: 'Luanda, Angola',
    skills: ['Python', 'Machine Learning', 'Analytics'],
    interests: ['IA', 'Big Data', 'Inovação'],
    pillars: ['criatividade', 'educacao'],
    connections: 289,
    projects: 8,
    compatibility: 91
  },
  {
    id: '17',
    name: 'Helena Gomes',
    email: 'helena@email.com',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150',
    profession: 'Consultora de Moda',
    bio: 'Elevando a moda angolana ao cenário internacional',
    location: 'Luanda, Angola',
    skills: ['Styling', 'Tendências', 'Branding'],
    interests: ['Moda', 'Design', 'Cultura'],
    pillars: ['arte', 'empreendedorismo'],
    connections: 723,
    projects: 10,
    compatibility: 79
  },
  {
    id: '18',
    name: 'Vítor Augusto',
    email: 'vitor@email.com',
    avatar: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=150',
    profession: 'Engenheiro Civil',
    bio: 'Construindo a infraestrutura do Angola de amanhã',
    location: 'Benguela, Angola',
    skills: ['Engenharia', 'Gestão de Projetos', 'BIM'],
    interests: ['Construção', 'Sustentabilidade', 'Urbanismo'],
    pillars: ['empreendedorismo'],
    connections: 345,
    projects: 6,
    compatibility: 68
  },
  {
    id: '19',
    name: 'Mónica Dias',
    email: 'monica@email.com',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
    profession: 'YouTuber e Influencer',
    bio: 'Criando conteúdo que educa e entretém milhares',
    location: 'Luanda, Angola',
    skills: ['Criação de Conteúdo', 'Vídeo', 'Marketing'],
    interests: ['Social Media', 'Educação', 'Entretenimento'],
    pillars: ['criatividade', 'educacao'],
    connections: 1567,
    projects: 14,
    compatibility: 87
  },
  {
    id: '20',
    name: 'Fernando Lopes',
    email: 'fernando@email.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    profession: 'CEO de Fintech',
    bio: 'Democratizando o acesso a serviços financeiros em Angola',
    location: 'Luanda, Angola',
    skills: ['Fintech', 'Liderança', 'Estratégia'],
    interests: ['Finanças', 'Tecnologia', 'Inclusão'],
    pillars: ['empreendedorismo', 'criatividade'],
    connections: 890,
    projects: 3,
    compatibility: 93
  }
];

export const mockGroups: Group[] = [
  {
    id: '1',
    name: 'Startups Angola',
    description: 'Comunidade de empreendedores e entusiastas de startups em Angola',
    pillar: 'empreendedorismo',
    members: 1234,
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400'
  },
  {
    id: '2',
    name: 'Arte Contemporânea Angolana',
    description: 'Espaço para artistas e apreciadores de arte contemporânea',
    pillar: 'arte',
    members: 567,
    image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=400'
  },
  {
    id: '3',
    name: 'Educadores Inovadores',
    description: 'Professores e educadores compartilhando metodologias modernas',
    pillar: 'educacao',
    members: 890,
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400'
  },
  {
    id: '4',
    name: 'Criativos Digitais',
    description: 'Designers, desenvolvedores e criativos digitais unidos',
    pillar: 'criatividade',
    members: 2345,
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400'
  },
  {
    id: '5',
    name: 'Investidores Anjo Angola',
    description: 'Rede de investidores apoiando startups locais',
    pillar: 'empreendedorismo',
    members: 234,
    image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400'
  },
  {
    id: '6',
    name: 'Música e Produção',
    description: 'Músicos, produtores e profissionais da indústria musical',
    pillar: 'arte',
    members: 678,
    image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400'
  },
  {
    id: '7',
    name: 'Tech Education',
    description: 'Aprendizado e ensino de tecnologia para todos',
    pillar: 'educacao',
    members: 1567,
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400'
  },
  {
    id: '8',
    name: 'Design Thinking Angola',
    description: 'Aplicando design thinking para resolver problemas reais',
    pillar: 'criatividade',
    members: 456,
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400'
  }
];

export const mockProjects: Project[] = [
  {
    id: '1',
    title: 'EduTech Angola',
    description: 'Plataforma de educação online acessível para estudantes angolanos',
    status: 'development',
    author: mockUsers[2],
    collaborators: [mockUsers[5], mockUsers[15]],
    pillar: 'educacao',
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    title: 'Arte nas Ruas',
    description: 'Projeto de arte urbana revitalizando espaços públicos em Luanda',
    status: 'launched',
    author: mockUsers[3],
    collaborators: [mockUsers[8], mockUsers[13]],
    pillar: 'arte',
    createdAt: '2023-11-20'
  },
  {
    id: '3',
    title: 'FinInclua',
    description: 'App de microcrédito e educação financeira para comunidades',
    status: 'development',
    author: mockUsers[19],
    collaborators: [mockUsers[1], mockUsers[9]],
    pillar: 'empreendedorismo',
    createdAt: '2024-02-01'
  },
  {
    id: '4',
    title: 'Creative Hub Luanda',
    description: 'Espaço de coworking focado em indústrias criativas',
    status: 'idea',
    author: mockUsers[0],
    collaborators: [mockUsers[4]],
    pillar: 'criatividade',
    createdAt: '2024-03-10'
  },
  {
    id: '5',
    title: 'Angola Sounds',
    description: 'Plataforma de streaming dedicada a música angolana',
    status: 'launched',
    author: mockUsers[7],
    collaborators: [mockUsers[18], mockUsers[10]],
    pillar: 'arte',
    createdAt: '2023-09-05'
  }
];

export const mockConversations: Conversation[] = [
  {
    id: '1',
    participant: mockUsers[0],
    lastMessage: 'Adorei a sua proposta de colaboração!',
    timestamp: '10:30',
    unread: 2
  },
  {
    id: '2',
    participant: mockUsers[4],
    lastMessage: 'Podemos marcar uma call para discutir?',
    timestamp: '09:15',
    unread: 0
  },
  {
    id: '3',
    participant: mockUsers[1],
    lastMessage: 'O projeto está evoluindo muito bem',
    timestamp: 'Ontem',
    unread: 1
  },
  {
    id: '4',
    participant: mockUsers[7],
    lastMessage: 'Obrigado pela conexão!',
    timestamp: 'Ontem',
    unread: 0
  },
  {
    id: '5',
    participant: mockUsers[2],
    lastMessage: 'Vamos agendar uma mentoria?',
    timestamp: '2 dias',
    unread: 0
  }
];

export const skillOptions = [
  'Design', 'Programação', 'Marketing', 'Vendas', 'Gestão', 'Comunicação',
  'Finanças', 'Estratégia', 'Criatividade', 'Liderança', 'Análise de Dados',
  'Produção de Conteúdo', 'Fotografia', 'Vídeo', 'Escrita', 'Música',
  'Artes Visuais', 'Pedagogia', 'Coaching', 'Networking', 'Inovação',
  'Sustentabilidade', 'E-commerce', 'Redes Sociais', 'UX/UI'
];

export const interestOptions = [
  'Tecnologia', 'Arte', 'Música', 'Educação', 'Empreendedorismo', 'Startups',
  'Investimentos', 'Cultura', 'Viagens', 'Gastronomia', 'Moda', 'Sustentabilidade',
  'Inovação Social', 'Saúde', 'Bem-estar', 'Esportes', 'Liderança',
  'Desenvolvimento Pessoal', 'Filantropia', 'Política', 'Economia', 'Ciência'
];

export const goalOptions = [
  { id: 'networking', label: 'Expandir minha rede de contatos' },
  { id: 'collaboration', label: 'Encontrar colaboradores para projetos' },
  { id: 'mentoring', label: 'Encontrar mentores ou ser mentor' },
  { id: 'business', label: 'Desenvolver oportunidades de negócio' },
  { id: 'learning', label: 'Aprender novas habilidades' },
  { id: 'hiring', label: 'Contratar talentos' },
  { id: 'visibility', label: 'Aumentar minha visibilidade profissional' },
  { id: 'community', label: 'Fazer parte de uma comunidade engajada' }
];

export const pillars = [
  { id: 'empreendedorismo', name: 'Empreendedorismo', icon: '🚀', color: 'from-orange-500 to-red-500', description: 'Conecte-se com empreendedores e construa negócios' },
  { id: 'arte', name: 'Arte', icon: '🎨', color: 'from-pink-500 to-purple-500', description: 'Explore e compartilhe expressões artísticas' },
  { id: 'educacao', name: 'Educação', icon: '📚', color: 'from-blue-500 to-cyan-500', description: 'Aprenda e ensine com profissionais dedicados' },
  { id: 'criatividade', name: 'Criatividade', icon: '💡', color: 'from-yellow-500 to-orange-500', description: 'Inove e crie soluções únicas' }
];

export const plans = [
  {
    id: 'basic',
    name: 'Básico',
    price: 2500,
    currency: 'AOA',
    period: '/mês',
    features: [
      'Até 50 conexões por mês',
      'Participação em 3 grupos',
      'Mensagens ilimitadas',
      'Perfil básico'
    ],
    popular: false
  },
  {
    id: 'professional',
    name: 'Profissional',
    price: 7500,
    currency: 'AOA',
    period: '/mês',
    features: [
      'Conexões ilimitadas',
      'Participação em grupos ilimitada',
      'Mensagens ilimitadas',
      'Perfil verificado',
      'Assistente IA avançado',
      'Criar até 5 projetos'
    ],
    popular: true
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 15000,
    currency: 'AOA',
    period: '/mês',
    features: [
      'Tudo do Profissional',
      'Destaque no feed',
      'Loja integrada',
      'Analytics avançado',
      'Suporte prioritário',
      'Projetos ilimitados',
      'Badge Premium'
    ],
    popular: false
  }
];
