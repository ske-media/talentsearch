import { Chat, Candidate, Message } from './types';

export const mockUser = {
  id: 'user1',
  name: 'Penda COULIBALY',
  email: 'marie.dubois@company.com'
};

export const mockChats: Chat[] = [
  {
    id: 'chat1',
    title: 'Traders Énergie Londres',
    createdAt: new Date('2024-01-15'),
    lastMessage: 'J\'ai trouvé 12 candidats spécialisés en trading d\'énergie...'
  },
  {
    id: 'chat2',
    title: 'Risk Managers Métaux Précieux',
    createdAt: new Date('2024-01-14'),
    lastMessage: 'Voici les experts en gestion de risques métaux...'
  },
  {
    id: 'chat3',
    title: 'Analystes Commodities Agricoles',
    createdAt: new Date('2024-01-12'),
    lastMessage: 'J\'ai identifié 18 spécialistes des matières premières agricoles...'
  }
];

export const mockCandidates: Candidate[] = [
  {
    id: 'candidate1',
    name: 'James Richardson',
    currentPosition: 'Senior Energy Trader',
    company: 'Goldman Sachs',
    location: 'Londres, UK',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    skills: ['Bloomberg Terminal', 'Gas Trading', 'Risk Management', 'Python'],
    experience: '8 ans',
    education: 'MSc Finance - London School of Economics',
    email: 'james.richardson@email.com',
    linkedin: 'james-richardson-trader'
  },
  {
    id: 'candidate2',
    name: 'Sophie Martinez',
    currentPosition: 'Metals Trading Director',
    company: 'JP Morgan',
    location: 'New York, USA',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    skills: ['Precious Metals', 'LME Trading', 'Risk Analytics', 'Reuters Eikon'],
    experience: '12 ans',
    education: 'MBA Finance - Wharton School',
    email: 'sophie.martinez@email.com',
    linkedin: 'sophie-martinez-metals'
  },
  {
    id: 'candidate3',
    name: 'Michael Chang',
    currentPosition: 'Agricultural Commodities Analyst',
    company: 'Cargill',
    location: 'Singapour',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    skills: ['Grain Trading', 'Weather Analytics', 'CBOT', 'MATLAB'],
    experience: '6 ans',
    education: 'MSc Agricultural Economics - Cornell University',
    email: 'michael.chang@email.com',
    linkedin: 'michael-chang-agri'
  },
  {
    id: 'candidate4',
    name: 'Isabella Santos',
    currentPosition: 'Oil & Gas Risk Manager',
    company: 'Shell Trading',
    location: 'Houston, USA',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    skills: ['Crude Oil', 'VaR Modeling', 'ICE Platform', 'Derivatives'],
    experience: '10 ans',
    education: 'MSc Energy Finance - University of Texas',
    email: 'isabella.santos@email.com',
    linkedin: 'isabella-santos-energy'
  }
];

export const mockMessages: Record<string, Message[]> = {
  'chat1': [
    {
      id: 'msg1',
      type: 'user',
      content: 'Je recherche des traders spécialisés en énergie à Londres avec au moins 5 ans d\'expérience sur les marchés gaziers',
      timestamp: new Date('2024-01-15T10:00:00')
    },
    {
      id: 'msg2',
      type: 'ai',
      content: 'Excellente requête ! Je vais rechercher des traders énergie à Londres avec 5+ ans d\'expérience sur le gaz. Préférez-vous des profils plutôt orientés trading spot, futures ou les deux ?',
      timestamp: new Date('2024-01-15T10:00:30')
    },
    {
      id: 'msg3',
      type: 'user',
      content: 'Plutôt futures avec une expertise sur les contrats NBP et TTF',
      timestamp: new Date('2024-01-15T10:01:00')
    },
    {
      id: 'msg4',
      type: 'candidate-results',
      candidates: mockCandidates,
      totalCount: 12,
      searchQuery: 'Traders énergie Londres 5+ ans NBP TTF futures',
      timestamp: new Date('2024-01-15T10:01:30')
    }
  ]
};

// Fonction utilitaire pour générer une réponse IA simulée
export const generateMockAIResponse = (userMessage: string): string => {
  const responses = [
    "Excellente demande ! Je vais analyser notre base de traders pour identifier les profils les plus adaptés à vos besoins.",
    "Je comprends parfaitement vos critères. Laissez-moi rechercher des professionnels du trading de commodities correspondants.",
    "Parfait ! Je vais filtrer notre réseau de spécialistes en matières premières pour vous proposer les meilleurs profils.",
    "Très intéressant ! Je vais examiner nos contacts dans le secteur du trading pour trouver les candidats idéaux."
  ];
  return responses[Math.floor(Math.random() * responses.length)];
};