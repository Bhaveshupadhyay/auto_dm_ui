import { apiClient } from "./client";
import {
  CampaignCreate,
  CampaignResponse,
  CampaignStatsResponse,
  CommentResponse,
  OrderDashboardResponse,
  SendDMRequest,
  SuccessResponse,
  SyncCommentsRequest,
  TelegramActionResponse,
  TelegramAddUserRequest,
  TelegramRemoveUserRequest,
} from "./types";

export const HealthService = {
  checkHealth: async () => {
    const response = await apiClient.get("/health");
    return response.data;
  },
};

export const CampaignService = {
  getCampaigns: async () => {
    const response = await apiClient.get<SuccessResponse<CampaignResponse[]>>("/api/v1/campaign");
    return response.data;
  },
  createCampaign: async (data: CampaignCreate) => {
    const response = await apiClient.post<SuccessResponse<CampaignResponse>>("/api/v1/campaign", data);
    return response.data;
  },
  getCampaignStats: async () => {
    const response = await apiClient.get<SuccessResponse<CampaignStatsResponse>>("/api/v1/campaign/stats");
    return response.data;
  },
  getCampaignById: async (campaignId: string) => {
    const response = await apiClient.get<SuccessResponse<CampaignResponse>>(`/api/v1/campaign/${campaignId}`);
    return response.data;
  },
  getCampaignComments: async (campaignId: string) => {
    const response = await apiClient.get<SuccessResponse<CommentResponse[]>>(`/api/v1/campaign/${campaignId}/comments`);
    return response.data;
  },
  deleteCampaign: async (campaignId: string) => {
    const response = await apiClient.delete<SuccessResponse<null>>(`/api/v1/campaign/${campaignId}`);
    return response.data;
  },
};

export const InstagramService = {
  syncComments: async (data: SyncCommentsRequest) => {
    const response = await apiClient.post<SuccessResponse<null>>("/api/v1/instagram/sync-comments", data);
    return response.data;
  },
  sendDm: async (data: SendDMRequest) => {
    const response = await apiClient.post<SuccessResponse<null>>("/api/v1/instagram/send-dm", data);
    return response.data;
  },
};

export const PaymentService = {
  getDashboard: async () => {
    const response = await apiClient.get<SuccessResponse<OrderDashboardResponse>>("/api/v1/payment/dashboard");
    return response.data;
  },
};

export const TelegramService = {
  addUser: async (data: TelegramAddUserRequest) => {
    const response = await apiClient.post<SuccessResponse<TelegramActionResponse>>("/api/v1/telegram/add-user", data);
    return response.data;
  },
  removeUser: async (data: TelegramRemoveUserRequest) => {
    const response = await apiClient.post<SuccessResponse<TelegramActionResponse>>("/api/v1/telegram/remove-user", data);
    return response.data;
  },
};

export const SchedulerService = {
  triggerSync: async () => {
    const response = await apiClient.post<SuccessResponse<null>>("/api/v1/scheduler/sync-now");
    return response.data;
  },
  triggerReminders: async () => {
    const response = await apiClient.post<SuccessResponse<null>>("/api/v1/scheduler/reminders-now");
    return response.data;
  },
  triggerExpiry: async () => {
    const response = await apiClient.post<SuccessResponse<null>>("/api/v1/scheduler/expiry-now");
    return response.data;
  },
};

export const LeadService = {
  getLeads: async () => {
    const response = await apiClient.get<SuccessResponse<CommentResponse[]>>("/api/v1/leads");
    return response.data;
  },
};
