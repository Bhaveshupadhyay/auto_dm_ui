import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { SchedulerService } from "@/api/services";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarClock, Play, Bell, CalendarOff, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

export function Scheduler() {
  const [results, setResults] = useState<Record<string, string>>({
    sync: "",
    reminders: "",
    expiry: "",
  });

  const syncMutation = useMutation({
    mutationFn: SchedulerService.triggerSync,
    onSuccess: () => {
      toast.success("Sync task triggered successfully.");
      setResults(prev => ({ ...prev, sync: `Last run: ${new Date().toLocaleTimeString()} - Success` }));
    },
    onError: () => {
      toast.error("Failed to trigger sync task.");
      setResults(prev => ({ ...prev, sync: `Last run: ${new Date().toLocaleTimeString()} - Failed` }));
    },
  });

  const remindersMutation = useMutation({
    mutationFn: SchedulerService.triggerReminders,
    onSuccess: () => {
      toast.success("Reminders task triggered successfully.");
      setResults(prev => ({ ...prev, reminders: `Last run: ${new Date().toLocaleTimeString()} - Success` }));
    },
    onError: () => {
      toast.error("Failed to trigger reminders task.");
      setResults(prev => ({ ...prev, reminders: `Last run: ${new Date().toLocaleTimeString()} - Failed` }));
    },
  });

  const expiryMutation = useMutation({
    mutationFn: SchedulerService.triggerExpiry,
    onSuccess: () => {
      toast.success("Expiry task triggered successfully.");
      setResults(prev => ({ ...prev, expiry: `Last run: ${new Date().toLocaleTimeString()} - Success` }));
    },
    onError: () => {
      toast.error("Failed to trigger expiry task.");
      setResults(prev => ({ ...prev, expiry: `Last run: ${new Date().toLocaleTimeString()} - Failed` }));
    },
  });

  const tasks = [
    {
      id: "sync",
      title: "Sync Comments",
      description: "Pulls new comments from active campaigns and runs AI intent analysis.",
      icon: RefreshCw,
      color: "text-blue-400",
      mutation: syncMutation,
      border: "hover:border-blue-500/50",
    },
    {
      id: "reminders",
      title: "Send Renewal Reminders",
      description: "Sends automated DMs to users whose subscription is expiring soon.",
      icon: Bell,
      color: "text-amber-400",
      mutation: remindersMutation,
      border: "hover:border-amber-500/50",
    },
    {
      id: "expiry",
      title: "Process Subscriptions Expiry",
      description: "Removes expired users from Telegram and updates database records.",
      icon: CalendarOff,
      color: "text-red-400",
      mutation: expiryMutation,
      border: "hover:border-red-500/50",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <CalendarClock className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Task Scheduler</h2>
          <p className="text-muted-foreground">
            Manually trigger background cron jobs.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3 pt-4">
        {tasks.map((task, index) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className={`glass-card h-full flex flex-col transition-all ${task.border}`}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="flex items-center gap-2">
                    <task.icon className={`w-5 h-5 ${task.color}`} />
                    {task.title}
                  </CardTitle>
                  <Badge variant={task.mutation.isPending ? "secondary" : "outline"} className="bg-black/20">
                    {task.mutation.isPending ? "Running..." : "Idle"}
                  </Badge>
                </div>
                <CardDescription className="pt-2">
                  {task.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-end space-y-4">
                {results[task.id] && (
                  <div className="text-xs font-mono text-muted-foreground bg-black/20 p-2 rounded-md border border-white/5">
                    {results[task.id]}
                  </div>
                )}
                <Button 
                  onClick={() => task.mutation.mutate()} 
                  disabled={task.mutation.isPending}
                  className="w-full"
                  variant="secondary"
                >
                  {task.mutation.isPending ? (
                    <span className="flex items-center">
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> Running
                    </span>
                  ) : (
                    <span className="flex items-center">
                      <Play className="w-4 h-4 mr-2" /> Run Task
                    </span>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
