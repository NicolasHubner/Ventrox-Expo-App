/**
 * Ventrox Entity - Core ventrox/earnings domain model
 */

export interface Ventrox {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: VentroxStatus;
  type: VentroxType;
  description: string;
  createdAt: Date;
  paidAt?: Date;
}

export enum VentroxStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  PAID = 'paid',
  REJECTED = 'rejected',
}

export enum VentroxType {
  MATCH = 'match',
  REFERRAL = 'referral',
  BONUS = 'bonus',
  TASK = 'task',
}

/**
 * Ventrox statistics for a user
 */
export interface VentroxStats {
  totalEarned: number;
  pendingAmount: number;
  paidAmount: number;
  currency: string;
}

/**
 * Request to create a new ventrox
 */
export interface CreateVentroxRequest {
  userId: string;
  amount: number;
  type: VentroxType;
  description: string;
}
