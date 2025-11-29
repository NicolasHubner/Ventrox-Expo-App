import { Match } from './types';

export const DUMMY_MATCHES: Match[] = [
  {
    id: '1',
    player1: { username: 'Ashwin', percentage: 0.0 },
    player2: { username: 'Nyxwarrior', percentage: 0.0 },
    wagerAmount: 10,
    status: 'winning',
    timeRemaining: 'Winning',
    date: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
  },
  {
    id: '2',
    player1: { username: 'Ashwin', percentage: 0.0 },
    player2: { username: 'Novablazer', percentage: 0.0 },
    wagerAmount: 10,
    status: 'in-progress',
    timeRemaining: '4h 0m',
    date: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
  },
  {
    id: '3',
    player1: { username: 'Ashwin', percentage: 2.5 },
    player2: { username: 'Astroreaper', percentage: 1.8 },
    wagerAmount: 5,
    status: 'in-progress',
    timeRemaining: '4h 0m',
    date: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
  },
  {
    id: '4',
    player1: { username: 'Ashwin', percentage: -1.2 },
    player2: { username: 'Cyberninja', percentage: 3.1 },
    wagerAmount: 15,
    status: 'losing',
    timeRemaining: '4h 0m',
    date: new Date(Date.now() - 20 * 60 * 60 * 1000), // 20 hours ago
  },
  {
    id: '5',
    player1: { username: 'Ashwin', percentage: 5.4 },
    player2: { username: 'Cyberninja', percentage: 2.1 },
    wagerAmount: 25,
    status: 'completed',
    timeRemaining: '4h 0m',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
  },
  {
    id: '6',
    player1: { username: 'Ashwin', percentage: -2.8 },
    player2: { username: 'Malcom', percentage: 4.5 },
    wagerAmount: 10,
    status: 'completed',
    timeRemaining: '4h 0m',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
  },
  {
    id: '7',
    player1: { username: 'Ashwin', percentage: 8.2 },
    player2: { username: 'Shadowblade', percentage: -1.5 },
    wagerAmount: 15,
    status: 'completed',
    timeRemaining: '4h 0m',
    date: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000), // 25 days ago
  },
  {
    id: '8',
    player1: { username: 'Ashwin', percentage: 3.7 },
    player2: { username: 'Thunderstrike', percentage: 2.9 },
    wagerAmount: 25,
    status: 'completed',
    timeRemaining: '4h 0m',
    date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000), // 60 days ago
  },
];

export const TIME_OPTIONS = [
  'Last 24h',
  'Last 3 days',
  'Last 7 days',
  'Last month',
  'Last year',
];

export const STATUS_OPTIONS = ['All', 'Wins', 'Losses'];

export const WAGER_OPTIONS = ['All', '$5', '$10', '$15', '$25'];
