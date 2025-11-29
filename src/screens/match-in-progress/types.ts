export type TabType = 'game-progress' | 'perks' | 'chat';

export interface Perk {
  id: string;
  name: string;
  icon: string;
  unlocked: boolean;
}

export interface Asset {
  id: string;
  name: string;
  symbol: string;
  price: number;
  originalGain: number;
  afterPerks: number;
  icon: string;
  hasPerk?: boolean;
}

export interface Player {
  id: string;
  name: string;
  avatar: string;
  performance: number;
  perksActive: number;
  perksTotal: number;
}

export interface ChatMessage {
  text: string;
  sender: 'user' | 'rival';
  avatar: string;
}
