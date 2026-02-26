import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
  points: number;
  xp: number;
  level: number;
  streak: number;
  lastCheckIn: string | null;
  scratchCards: number;
  isClubMember: boolean;
  balance: number;
}

export interface Terminal {
  id: string;
  name: string;
  location: string;
}

export interface Mission {
  id: string;
  title: string;
  reward: number;
  progress: number;
  total: number;
  completed: boolean;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  image: string;
  terminalId: string;
}

export interface Store {
  id: string;
  name: string;
  terminalId: string;
  image: string;
  rating: number;
  prepTime: string;
}

export interface MenuItem {
  id: string;
  storeId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isPopular?: boolean;
  isFast?: boolean;
}

export interface Order {
  id: string;
  storeName: string;
  itemName: string;
  price: number;
  status: 'preparing' | 'ready' | 'picked_up';
  timestamp: string;
}

export interface Professional {
  id: string;
  name: string;
  avatar: string;
  category: string;
  description: string;
  rating: number;
  reviewsCount: number;
  location: string;
  skills: string[];
  isHighlighted?: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
}

export interface ServiceRequest {
  id: string;
  userId: string;
  userName: string;
  category: string;
  description: string;
  location: string;
  status: 'open' | 'closed';
  timestamp: string;
}

export interface Proposal {
  id: string;
  requestId: string;
  professionalId: string;
  professionalName: string;
  professionalAvatar: string;
  price?: number;
  message: string;
  timestamp: string;
}

export interface Review {
  id: string;
  professionalId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  timestamp: string;
}

export interface ProtectionPlan {
  id: string;
  name: string;
  price: number;
  benefits: string[];
  color: string;
}

export interface ProtectionSubscription {
  id: string;
  userId: string;
  planId: string;
  startDate: string;
  status: 'active' | 'expired' | 'canceled';
}

export interface ProtectionBenefitUsage {
  id: string;
  subscriptionId: string;
  benefitName: string;
  storeName: string;
  timestamp: string;
  status: 'used' | 'pending';
}

export interface PartnerStore {
  id: string;
  name: string;
  location: string;
  terminalId: string;
  rating: number;
}

export interface CreditRequest {
  id: string;
  userId: string;
  fullName: string;
  cpf: string;
  phone: string;
  address: string;
  profession: string;
  income: number;
  workTime: string;
  status: 'pending' | 'approved' | 'rejected';
  requestedAmount: number;
  approvedAmount?: number;
  timestamp: string;
}

export interface Loan {
  id: string;
  userId: string;
  amount: number;
  totalToPay: number;
  dueDate: string;
  status: 'active' | 'paid' | 'overdue';
  timestamp: string;
}

export interface CreditPayment {
  id: string;
  loanId: string;
  amount: number;
  timestamp: string;
}

export interface WalletTransaction {
  id: string;
  type: 'deposit' | 'transfer' | 'payment';
  amount: number;
  description: string;
  timestamp: string;
  status: 'completed' | 'pending';
}

export const TERMINALS: Terminal[] = [
  { id: 'rio-das-pedras', name: 'Rio das Pedras', location: 'Rio de Janeiro' },
  { id: 'niteroi', name: 'Niterói', location: 'Niterói' },
  { id: 'charitas', name: 'Charitas', location: 'Niterói' },
  { id: 'cocota', name: 'Cocota', location: 'Ilha do Governador' },
  { id: 'paqueta', name: 'Paquetá', location: 'Ilha de Paquetá' },
];

export const INITIAL_USER: User = {
  id: 'user-1',
  name: 'Sérgio',
  avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150',
  points: 450,
  xp: 1200,
  level: 5,
  streak: 3,
  lastCheckIn: null,
  scratchCards: 2,
  isClubMember: false,
  balance: 124.50,
};

export const STORES: Store[] = [
  { id: 's1', name: 'Lanchonete Express', terminalId: 'rio-das-pedras', image: 'https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?auto=format&fit=crop&q=80&w=400&h=300', rating: 4.8, prepTime: '5-10 min' },
  { id: 's2', name: 'Café do Terminal', terminalId: 'rio-das-pedras', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=400&h=300', rating: 4.5, prepTime: '3-5 min' },
  { id: 's3', name: 'Rei do Pão de Queijo', terminalId: 'rio-das-pedras', image: 'https://images.unsplash.com/photo-1634141510639-d691d86f47be?auto=format&fit=crop&q=80&w=400&h=300', rating: 4.9, prepTime: '2-4 min' },
];

export const MENU_ITEMS: MenuItem[] = [
  { id: 'i1', storeId: 's1', name: 'Combo Salgado + Refri', description: 'Coxinha grande + Guaravita 290ml', price: 12.50, image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=400&h=300', isPopular: true },
  { id: 'i2', storeId: 's2', name: 'Combo Café da Manhã', description: 'Café com leite + Pão na chapa', price: 9.90, image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&q=80&w=400&h=300', isFast: true },
  { id: 'i3', storeId: 's3', name: 'Porção de Pão de Queijo', description: '6 unidades quentinhas', price: 7.00, image: 'https://images.unsplash.com/photo-1634141510639-d691d86f47be?auto=format&fit=crop&q=80&w=400&h=300', isFast: true },
];

export const DAILY_MISSIONS: Mission[] = [
  { id: 'm1', title: 'Check-in Diário', reward: 50, progress: 0, total: 1, completed: false },
  { id: 'm2', title: 'Use o QR Pay', reward: 100, progress: 0, total: 1, completed: false },
  { id: 'm3', title: 'Complete 5 travessias na semana', reward: 200, progress: 3, total: 5, completed: false },
];

export const TERMINAL_OFFERS: Offer[] = [
  { id: 'o1', title: 'Café do Terminal', description: 'Café + Pão de Queijo', discount: '20% OFF', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400&h=300', terminalId: 'rio-das-pedras' },
  { id: 'o2', title: 'Lanches Express', description: 'Combo Hambúrguer', discount: 'R$ 5,00 OFF', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=400&h=300', terminalId: 'niteroi' },
  { id: 'o3', title: 'Rei do Pão de Queijo', description: 'Combo 10 unidades', discount: '15% OFF', image: 'https://images.unsplash.com/photo-1634141510639-d691d86f47be?auto=format&fit=crop&q=80&w=400&h=300', terminalId: 'rio-das-pedras' },
  { id: 'o4', title: 'Guaravita Express', description: 'Guaravita Gelado 290ml', discount: 'R$ 1,00 OFF', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400&h=300', terminalId: 'rio-das-pedras' },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  { id: 'cat1', name: 'Doméstica', icon: '🏠' },
  { id: 'cat2', name: 'Faxina', icon: '🧹' },
  { id: 'cat3', name: 'Pedreiro', icon: '🧱' },
  { id: 'cat4', name: 'Eletricista', icon: '⚡' },
  { id: 'cat5', name: 'Encanador', icon: '🚰' },
  { id: 'cat6', name: 'Pintor', icon: '🎨' },
  { id: 'cat7', name: 'Fretes', icon: '🚚' },
  { id: 'cat8', name: 'Marceneiro', icon: '🪚' },
  { id: 'cat9', name: 'Eventos', icon: '🎉' },
  { id: 'cat10', name: 'Montador', icon: '🔧' },
  { id: 'cat11', name: 'Jardineiro', icon: '🌿' },
  { id: 'cat12', name: 'Diarista', icon: '🧺' },
  { id: 'cat13', name: 'Cozinheira', icon: '🍳' },
  { id: 'cat14', name: 'Babá', icon: '👶' },
  { id: 'cat15', name: 'Pet Sitter', icon: '🐕' },
];

export const PROFESSIONALS: Professional[] = [
  { 
    id: 'p1', 
    name: 'Ricardo Santos', 
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150&h=150', 
    category: 'Pedreiro', 
    description: 'Especialista em reformas e acabamentos finos. 15 anos de experiência.', 
    rating: 4.9, 
    reviewsCount: 124, 
    location: 'Rio das Pedras', 
    skills: ['Alvenaria', 'Piso', 'Revestimento'],
    isHighlighted: true
  },
  { 
    id: 'p2', 
    name: 'Maria Oliveira', 
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150', 
    category: 'Faxina', 
    description: 'Limpeza residencial e comercial. Detalhista e confiável.', 
    rating: 4.8, 
    reviewsCount: 89, 
    location: 'Niterói', 
    skills: ['Limpeza Pesada', 'Organização', 'Passadoria']
  },
  { 
    id: 'p3', 
    name: 'Carlos Lima', 
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150', 
    category: 'Eletricista', 
    description: 'Instalações elétricas, manutenção e reparos em geral.', 
    rating: 4.7, 
    reviewsCount: 56, 
    location: 'Rio das Pedras', 
    skills: ['Fiação', 'Quadros', 'Iluminação']
  },
];

export const MOCK_REQUESTS: ServiceRequest[] = [
  { 
    id: 'req1', 
    userId: 'user-99', 
    userName: 'Ana Costa',
    category: 'Encanador', 
    description: 'Vazamento na pia da cozinha. Preciso de urgência.', 
    location: 'Rio das Pedras', 
    status: 'open', 
    timestamp: 'Hoje, 10:30' 
  },
  { 
    id: 'req2', 
    userId: 'user-88', 
    userName: 'João Pedro',
    category: 'Pintor', 
    description: 'Pintura de um quarto de 12m2. Já tenho a tinta.', 
    location: 'Niterói', 
    status: 'open', 
    timestamp: 'Ontem, 15:45' 
  },
];

export const PROTECTION_PLANS: ProtectionPlan[] = [
  {
    id: 'plan-basic',
    name: 'Plano Básico',
    price: 9.90,
    benefits: [
      'Desconto em película',
      'Desconto em capinha',
      '1 limpeza simples por mês'
    ],
    color: 'bg-blue-500'
  },
  {
    id: 'plan-protection',
    name: 'Plano Proteção',
    price: 19.90,
    benefits: [
      'Troca de película a cada 3 meses',
      'Desconto maior em capinhas',
      'Desconto em pequenos reparos',
      'Atendimento prioritário'
    ],
    color: 'bg-indigo-600'
  },
  {
    id: 'plan-complete',
    name: 'Plano Completo',
    price: 29.90,
    benefits: [
      'Película incluída (sem custo)',
      'Desconto maior em acessórios',
      'Desconto em reparos',
      'Caixa Bônus mensal no app'
    ],
    color: 'bg-purple-700'
  }
];

export const PARTNER_STORES: PartnerStore[] = [
  { id: 'ps1', name: 'Cell Express Rio', location: 'Próximo ao Terminal Rio das Pedras', terminalId: 'rio-das-pedras', rating: 4.8 },
  { id: 'ps2', name: 'Niterói Tech Care', location: 'Shopping ao lado do Terminal Niterói', terminalId: 'niteroi', rating: 4.7 },
  { id: 'ps3', name: 'Ilha Mobile Repair', location: 'Rua principal do Terminal Cocota', terminalId: 'cocota', rating: 4.5 },
];
