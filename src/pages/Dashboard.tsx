import { useQuery } from "@tanstack/react-query";
import { CampaignService, PaymentService } from "@/api/services";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import {
  Megaphone,
  MessageSquare,
  Users,
  Send,
  CreditCard,
  UserCheck,
  UserMinus,
  Hourglass,
} from "lucide-react";

const MotionCard = motion(Card);

export function Dashboard() {
  const { data: campaignStats, isLoading: isCampaignStatsLoading } = useQuery({
    queryKey: ["campaignStats"],
    queryFn: CampaignService.getCampaignStats,
  });

  const { data: paymentStats, isLoading: isPaymentStatsLoading } = useQuery({
    queryKey: ["paymentStats"],
    queryFn: PaymentService.getDashboard,
  });

  const stats = campaignStats?.data;
  const payments = paymentStats?.data;

  const kpis = [
    {
      title: "Total Campaigns",
      value: stats?.total_campaigns ?? 0,
      icon: Megaphone,
      color: "text-blue-500",
      isLoading: isCampaignStatsLoading,
    },
    {
      title: "Active Campaigns",
      value: stats?.active_campaigns ?? 0,
      icon: Megaphone,
      color: "text-green-500",
      isLoading: isCampaignStatsLoading,
    },
    {
      title: "Total Comments",
      value: stats?.total_comments ?? 0,
      icon: MessageSquare,
      color: "text-purple-500",
      isLoading: isCampaignStatsLoading,
    },
    {
      title: "Interested Users",
      value: stats?.interested_users ?? 0,
      icon: Users,
      color: "text-orange-500",
      isLoading: isCampaignStatsLoading,
    },
    {
      title: "DMs Sent",
      value: stats?.dms_sent ?? 0,
      icon: Send,
      color: "text-pink-500",
      isLoading: isCampaignStatsLoading,
    },
    {
      title: "Revenue",
      value: `$${payments?.revenue?.toFixed(2) ?? "0.00"}`,
      icon: CreditCard,
      color: "text-emerald-500",
      isLoading: isPaymentStatsLoading,
    },
    {
      title: "Active Users",
      value: payments?.active_users ?? 0,
      icon: UserCheck,
      color: "text-cyan-500",
      isLoading: isPaymentStatsLoading,
    },
    {
      title: "Expired Users",
      value: payments?.expired_users ?? 0,
      icon: UserMinus,
      color: "text-red-500",
      isLoading: isPaymentStatsLoading,
    },
    {
      title: "Pending Payments",
      value: payments?.pending_payments ?? 0,
      icon: Hourglass,
      color: "text-yellow-500",
      isLoading: isPaymentStatsLoading,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white">Dashboard</h2>
        <p className="text-muted-foreground mt-2">
          Overview of your automated Instagram course sales.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {kpis.map((kpi, index) => (
          <MotionCard
            key={kpi.title}
            className="glass-card overflow-hidden relative group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {kpi.title}
              </CardTitle>
              <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
            </CardHeader>
            <CardContent>
              {kpi.isLoading ? (
                <Skeleton className="h-8 w-20 bg-white/10" />
              ) : (
                <div className="text-2xl font-bold text-white">
                  {/* Basic Counter Animation using framer-motion approach would be a bit complex for string/numbers, just rendering directly */}
                  {kpi.value}
                </div>
              )}
            </CardContent>
          </MotionCard>
        ))}
      </div>
    </div>
  );
}
