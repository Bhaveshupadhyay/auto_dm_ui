import { useQuery } from "@tanstack/react-query";
import { HealthService } from "@/api/services";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Settings as SettingsIcon, Server, CheckCircle2, XCircle, Activity } from "lucide-react";
import { motion } from "framer-motion";

export function Settings() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["health"],
    queryFn: HealthService.checkHealth,
    retry: false,
  });

  const isHealthy = !isError && data;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gray-500/10 rounded-lg">
          <SettingsIcon className="w-6 h-6 text-gray-400" />
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Settings</h2>
          <p className="text-muted-foreground">
            System status and platform configuration.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 pt-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Server className="w-5 h-5 text-indigo-400" />
                System Health
              </CardTitle>
              <CardDescription>
                Current operational status of the IntentDM backend.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg border border-white/5">
                <div className="flex items-center gap-3">
                  <Activity className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium text-sm text-gray-200">API Status</span>
                </div>
                {isLoading ? (
                  <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Checking...</Badge>
                ) : isHealthy ? (
                  <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Operational
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-red-500/10 text-red-500 border-red-500/20 flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> Down
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg border border-white/5">
                <div className="flex items-center gap-3">
                  <Server className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium text-sm text-gray-200">Backend Version</span>
                </div>
                <span className="text-sm text-muted-foreground font-mono">
                  v0.1.0 (Auto DM MVP)
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
