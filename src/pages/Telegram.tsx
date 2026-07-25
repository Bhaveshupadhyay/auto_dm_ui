import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { TelegramService } from "@/api/services";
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
import { Send, UserPlus, UserMinus, Copy } from "lucide-react";
import { motion } from "framer-motion";

const telegramSchema = z.object({
  user_id: z.string().min(1, "User ID is required"),
  campaign_id: z.string().min(1, "Campaign ID is required"),
});

export function Telegram() {
  const [addOpen, setAddOpen] = useState(false);
  const [removeOpen, setRemoveOpen] = useState(false);
  const [inviteLink, setInviteLink] = useState<string | null>(null);

  const addMutation = useMutation({
    mutationFn: TelegramService.addUser,
    onSuccess: (response) => {
      toast.success("User added successfully!");
      if (response.data?.invite_link) {
        setInviteLink(response.data.invite_link);
      }
      form.reset();
    },
    onError: () => {
      toast.error("Failed to add user to Telegram.");
    },
  });

  const removeMutation = useMutation({
    mutationFn: TelegramService.removeUser,
    onSuccess: () => {
      toast.success("User removed successfully!");
      setRemoveOpen(false);
      removeForm.reset();
    },
    onError: () => {
      toast.error("Failed to remove user from Telegram.");
    },
  });

  const form = useForm<z.infer<typeof telegramSchema>>({
    resolver: zodResolver(telegramSchema),
    defaultValues: { user_id: "", campaign_id: "" },
  });

  const removeForm = useForm<z.infer<typeof telegramSchema>>({
    resolver: zodResolver(telegramSchema),
    defaultValues: { user_id: "", campaign_id: "" },
  });

  const onAddSubmit = (values: z.infer<typeof telegramSchema>) => {
    addMutation.mutate(values);
  };

  const onRemoveSubmit = (values: z.infer<typeof telegramSchema>) => {
    removeMutation.mutate(values);
  };

  const copyLink = () => {
    if (inviteLink) {
      navigator.clipboard.writeText(inviteLink);
      toast.success("Invite link copied to clipboard");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-[#0088cc]/10 rounded-lg">
          <Send className="w-6 h-6 text-[#0088cc]" />
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Telegram</h2>
          <p className="text-muted-foreground">
            Manage course group access manually.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 pt-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <Card className="glass-card h-full border-blue-500/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-blue-400" />
                Add User
              </CardTitle>
              <CardDescription>
                Generate an invite link and grant access to the Telegram course group.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Dialog open={addOpen} onOpenChange={(open) => {
                setAddOpen(open);
                if (!open) setInviteLink(null);
              }}>
                <DialogTrigger asChild>
                  <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700">
                    Open Add User Modal
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-card sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Add User to Telegram</DialogTitle>
                    <DialogDescription>
                      Provide the user ID and campaign ID to generate a unique invite link.
                    </DialogDescription>
                  </DialogHeader>
                  
                  {inviteLink ? (
                    <div className="py-6 space-y-4 text-center">
                      <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 font-medium">
                        User successfully marked as joined.
                      </div>
                      <div className="flex items-center gap-2 mt-4">
                        <Input readOnly value={inviteLink} className="bg-black/40 font-mono text-sm" />
                        <Button variant="secondary" size="icon" onClick={copyLink}>
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                      <Button className="w-full mt-4" onClick={() => { setAddOpen(false); setInviteLink(null); }}>
                        Done
                      </Button>
                    </div>
                  ) : (
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onAddSubmit)} className="space-y-4 pt-4">
                        <FormField
                          control={form.control as any}
                          name="user_id"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>User ID</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g. 123456" className="bg-black/20" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control as any}
                          name="campaign_id"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Campaign ID</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g. cam_123" className="bg-black/20" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <DialogFooter>
                          <Button type="submit" disabled={addMutation.isPending} className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                            {addMutation.isPending ? "Adding..." : "Add User"}
                          </Button>
                        </DialogFooter>
                      </form>
                    </Form>
                  )}
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}>
          <Card className="glass-card h-full border-red-500/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserMinus className="w-5 h-5 text-red-400" />
                Remove User
              </CardTitle>
              <CardDescription>
                Revoke access and kick the user from the Telegram group.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Dialog open={removeOpen} onOpenChange={setRemoveOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full sm:w-auto border-red-500/50 hover:bg-red-500/10 text-red-400">
                    Open Remove Modal
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-card sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Remove User</DialogTitle>
                    <DialogDescription>
                      This will immediately revoke their access to the course group.
                    </DialogDescription>
                  </DialogHeader>
                  <Form {...removeForm}>
                    <form onSubmit={removeForm.handleSubmit(onRemoveSubmit)} className="space-y-4 pt-4">
                      <FormField
                        control={removeForm.control as any}
                        name="user_id"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>User ID</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. 123456" className="bg-black/20" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={removeForm.control as any}
                        name="campaign_id"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Campaign ID</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. cam_123" className="bg-black/20" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <DialogFooter>
                        <Button type="submit" disabled={removeMutation.isPending} variant="destructive" className="w-full mt-4">
                          {removeMutation.isPending ? "Removing..." : "Confirm Removal"}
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
