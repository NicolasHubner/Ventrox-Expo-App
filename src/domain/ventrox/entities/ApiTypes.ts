/**
 * Ventrox API Types - Raw API response structures
 */

export interface ApiVentrox {
  ventrox_id: string;
  user_id: string;
  amount: number;
  currency: string;
  status: string;
  type: string;
  description: string;
  created_at: string;
  paid_at?: string;
}

export interface ApiVentroxStats {
  total_earned: number;
  pending_amount: number;
  paid_amount: number;
  currency: string;
}

export interface ApiCreateVentroxRequest {
  user_id: string;
  amount: number;
  type: string;
  description: string;
}

export interface ApiVentroxListResponse {
  ventroxs: ApiVentrox[];
  total: number;
  page: number;
  limit: number;
}
