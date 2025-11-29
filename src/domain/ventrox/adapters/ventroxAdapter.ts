import type {
  ApiVentrox,
  ApiVentroxStats,
  ApiCreateVentroxRequest,
} from '../entities/ApiTypes';
import type {
  Ventrox,
  VentroxStats,
  CreateVentroxRequest,
  VentroxStatus,
  VentroxType,
} from '../entities/Ventrox';

/**
 * Ventrox Adapter - Data transformation layer
 * Converts between API types and domain entities
 */

export const ventroxAdapter = {
  /**
   * Convert API ventrox to domain Ventrox entity
   */
  toVentrox: (apiVentrox: ApiVentrox): Ventrox => ({
    id: apiVentrox.ventrox_id,
    userId: apiVentrox.user_id,
    amount: apiVentrox.amount,
    currency: apiVentrox.currency,
    status: apiVentrox.status as VentroxStatus,
    type: apiVentrox.type as VentroxType,
    description: apiVentrox.description,
    createdAt: new Date(apiVentrox.created_at),
    paidAt: apiVentrox.paid_at ? new Date(apiVentrox.paid_at) : undefined,
  }),

  /**
   * Convert API ventrox stats to domain VentroxStats entity
   */
  toVentroxStats: (apiStats: ApiVentroxStats): VentroxStats => ({
    totalEarned: apiStats.total_earned,
    pendingAmount: apiStats.pending_amount,
    paidAmount: apiStats.paid_amount,
    currency: apiStats.currency,
  }),

  /**
   * Convert domain CreateVentroxRequest to API request format
   */
  toApiCreateVentroxRequest: (data: CreateVentroxRequest): ApiCreateVentroxRequest => ({
    user_id: data.userId,
    amount: data.amount,
    type: data.type,
    description: data.description,
  }),

  /**
   * Convert array of API ventroxs to domain Ventrox entities
   */
  toVentroxList: (apiVentroxs: ApiVentrox[]): Ventrox[] =>
    apiVentroxs.map(apiVentrox => ventroxAdapter.toVentrox(apiVentrox)),
};
