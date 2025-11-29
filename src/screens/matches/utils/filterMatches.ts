import { Match } from '../types';

interface FilterOptions {
  timeFilter: string;
  statusFilter: string;
  wagerFilter: string;
}

export const filterMatches = (
  matches: Match[],
  { timeFilter, statusFilter, wagerFilter }: FilterOptions
): Match[] =>
  matches.filter(match => {
    // Time filter
    const now = Date.now();
    const matchDate = match.date.getTime();
    const hoursDiff = (now - matchDate) / (1000 * 60 * 60);
    const daysDiff = hoursDiff / 24;

    let passesTimeFilter = true;
    if (timeFilter === 'Last 24h' || timeFilter === '24h') {
      passesTimeFilter = hoursDiff <= 24;
    } else if (timeFilter === 'Last 3 days' || timeFilter === '3d') {
      passesTimeFilter = daysDiff <= 3;
    } else if (timeFilter === 'Last 7 days' || timeFilter === '7d') {
      passesTimeFilter = daysDiff <= 7;
    } else if (timeFilter === 'Last month') {
      passesTimeFilter = daysDiff <= 30;
    } else if (timeFilter === 'Last year') {
      passesTimeFilter = daysDiff <= 365;
    }

    // Status filter
    let passesStatusFilter = true;
    if (statusFilter === 'Wins') {
      passesStatusFilter =
        match.status === 'winning' ||
        (match.status === 'completed' &&
          match.player1.percentage > match.player2.percentage);
    } else if (statusFilter === 'Losses') {
      passesStatusFilter =
        match.status === 'losing' ||
        (match.status === 'completed' &&
          match.player1.percentage < match.player2.percentage);
    }

    // Wager filter
    let passesWagerFilter = true;
    if (wagerFilter !== 'All') {
      const wagerAmount = parseInt(wagerFilter.replace('$', ''));
      passesWagerFilter = match.wagerAmount === wagerAmount;
    }

    return passesTimeFilter && passesStatusFilter && passesWagerFilter;
  });
