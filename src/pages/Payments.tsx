import { useQuery } from "@tanstack/react-query";
import { PaymentService } from "@/api/services";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { CreditCard, DollarSign, UserCheck, UserX, Clock } from "lucide-react";

export function Payments() {
  const { data, isLoading } = useQuery({
    queryKey: ["paymentStats"],
    queryFn: PaymentService.getDashboard,
  });

  const stats = data?.data;

  const kpis = [
    {
      title: "Total Revenue",
      value: `$${stats?.revenue?.toFixed(2) ?? "0.00"}`,
      icon: DollarSign,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      border: "border-emerald-400/20",
    },
    {
      title: "Active Subscribers",
      value: stats?.active_users ?? 0,
      icon: UserCheck,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      border: "border-blue-400/20",
    },
    {
      title: "Expired Subscribers",
      value: stats?.expired_users ?? 0,
      icon: UserX,
      color: "text-red-400",
      bg: "bg-red-400/10",
      border: "border-red-400/20",
    },
    {
      title: "Pending Payments",
      value: stats?.pending_payments ?? 0,
      icon: Clock,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      border: "border-amber-400/20",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-emerald-500/10 rounded-lg">
          <CreditCard className="w-6 h-6 text-emerald-500" />
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Payments</h2>
          <p className="text-muted-foreground">
            Revenue tracking and subscription status overview.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 pt-4">
        {kpis.map((kpi, index) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className={`glass-card relative overflow-hidden ${kpi.border} transition-colors hover:bg-white/10`}>
              <div className={`absolute top-0 right-0 p-4 rounded-bl-3xl ${kpi.bg}`}>
                <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {kpi.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <Skeleton className="h-10 w-24 bg-white/10" />
                ) : (
                  <div className="text-3xl font-bold text-white tracking-tight">
                    {kpi.value}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
