export interface Match {
  id: string;
  player1: {
    username: string;
    percentage: number;
  };
  player2: {
    username: string;
    percentage: number;
  };
  wagerAmount: number;
  status: 'winning' | 'losing' | 'in-progress' | 'completed';
  timeRemaining: string;
  date: Date;
}

export type FilterType = 'time' | 'status' | 'wager';
