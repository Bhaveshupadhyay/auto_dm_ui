export interface CampaignCreate {
  instagram_media_id: string;
  keyword: string;
  payment_link: string;
  telegram_group_id: string;
  subscription_days?: number;
}

export interface CampaignResponse {
  id: string;
  instagram_media_id: string;
  keyword: string;
  payment_link: string;
  telegram_group_id: string;
  subscription_days: number;
  status: string;
  created_at: string;
}

export interface CampaignStatsResponse {
  total_campaigns: number;
  active_campaigns: number;
  total_comments: number;
  interested_users: number;
  dms_sent: number;
}

export interface CommentResponse {
  id: string;
  campaign_id: string;
  instagram_comment_id: string;
  instagram_user_id: string;
  comment_text: string;
  intent?: string | null;
  confidence?: number | null;
  intent_reason?: string | null;
  dm_sent: boolean;
  created_at: string;
}

export interface OrderDashboardResponse {
  revenue: number;
  active_users: number;
  expired_users: number;
  pending_payments: number;
}

export interface SyncCommentsRequest {
  campaign_id?: string | null;
}

export interface SendDMRequest {
  comment_id: string;
}

export interface TelegramAddUserRequest {
  user_id: string;
  campaign_id: string;
}

export interface TelegramRemoveUserRequest {
  user_id: string;
  campaign_id: string;
}

export interface TelegramActionResponse {
  success: boolean;
  invite_link?: string | null;
  message: string;
}

export interface SuccessResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
}
