import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { InstagramService } from "@/api/services";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RefreshCw, Send, Camera } from "lucide-react";
import { motion } from "framer-motion";

const dmSchema = z.object({
  comment_id: z.string().min(1, "Comment ID is required"),
});

export function InstagramOperations() {
  const queryClient = useQueryClient();
  const [dmOpen, setDmOpen] = useState(false);

  const syncMutation = useMutation({
    mutationFn: InstagramService.syncComments,
    onSuccess: () => {
      toast.success("Sync triggered successfully. AI is processing comments.");
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      queryClient.invalidateQueries({ queryKey: ["campaignStats"] });
    },
    onError: () => {
      toast.error("Failed to trigger comment sync.");
    },
  });

  const dmMutation = useMutation({
    mutationFn: InstagramService.sendDm,
    onSuccess: () => {
      toast.success("Direct Message sent successfully!");
      setDmOpen(false);
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["leads"] });
    },
    onError: () => {
      toast.error("Failed to send Direct Message.");
    },
  });

  const form = useForm<z.infer<typeof dmSchema>>({
    resolver: zodResolver(dmSchema),
    defaultValues: {
      comment_id: "",
    },
  });

  const onDmSubmit = (values: z.infer<typeof dmSchema>) => {
    dmMutation.mutate(values);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white">Instagram Operations</h2>
        <p className="text-muted-foreground mt-2">
          Manual controls for syncing and sending DMs.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <Card className="glass-card h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-blue-400" />
                Sync Comments
              </CardTitle>
              <CardDescription>
                Manually trigger a sync for all active campaigns to pull new comments and run AI intent analysis.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={() => syncMutation.mutate({})} 
                disabled={syncMutation.isPending}
                className="w-full sm:w-auto blue-glow"
              >
                {syncMutation.isPending ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Syncing...
                  </>
                ) : (
                  <>
                    <Camera className="w-4 h-4 mr-2" />
                    Trigger Sync Now
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}>
          <Card className="glass-card h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="w-5 h-5 text-purple-400" />
                Manual Send DM
              </CardTitle>
              <CardDescription>
                Force send a DM for a specific comment ID regardless of AI intent.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Dialog open={dmOpen} onOpenChange={setDmOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full sm:w-auto border-purple-500/50 hover:bg-purple-500/10 text-purple-400">
                    <Send className="w-4 h-4 mr-2" />
                    Open DM Modal
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-card sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Send Manual DM</DialogTitle>
                    <DialogDescription>
                      Enter the internal Comment ID to send the campaign's payment link immediately.
                    </DialogDescription>
                  </DialogHeader>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onDmSubmit)} className="space-y-4 pt-4">
                      <FormField
                        control={form.control as any}
                        name="comment_id"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Comment ID</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. 9876543210" className="bg-black/20" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <DialogFooter>
                        <Button type="submit" disabled={dmMutation.isPending} className="w-full mt-4 bg-purple-600 hover:bg-purple-700">
                          {dmMutation.isPending ? "Sending..." : "Send Message"}
                        </Button>
                      </DialogFooter>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
