import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Plus, Trash2, ExternalLink } from "lucide-react";

import { CampaignService, InstagramService } from "@/api/services";
import { CampaignCreate } from "@/api/types";
import type { CommentResponse } from "@/api/types";
import { Button } from "@/components/ui/button";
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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CheckCircle2, XCircle } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const campaignSchema = z.object({
  instagram_media_id: z.string().min(1, "Media ID is required"),
  keyword: z.string().min(1, "Keyword is required").max(100),
  payment_link: z.string().url("Must be a valid URL"),
  telegram_group_id: z.string().min(1, "Group ID is required"),
  subscription_days: z.coerce.number().min(1).max(365).default(30),
});

export function Campaigns() {
  const queryClient = useQueryClient();
  const [createOpen, setCreateOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["campaigns"],
    queryFn: CampaignService.getCampaigns,
  });

  const createMutation = useMutation({
    mutationFn: CampaignService.createCampaign,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      setCreateOpen(false);
      form.reset();
      toast.success("Campaign created successfully");
    },
    onError: () => {
      toast.error("Failed to create campaign");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: CampaignService.deleteCampaign,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      setDeleteId(null);
      toast.success("Campaign deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete campaign");
    },
  });

  const form = useForm<z.infer<typeof campaignSchema>>({
    resolver: zodResolver(campaignSchema) as any,
    defaultValues: {
      instagram_media_id: "",
      keyword: "",
      payment_link: "",
      telegram_group_id: "",
      subscription_days: 30,
    },
  });

  const onSubmit = (values: z.infer<typeof campaignSchema>) => {
    createMutation.mutate(values as CampaignCreate);
  };

  const sendDmMutation = useMutation({
    mutationFn: InstagramService.sendDm,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaignComments", selectedCampaignId] });
      toast.success("DM sent successfully");
    },
    onError: () => {
      toast.error("Failed to send DM");
    },
  });

  const { data: commentsData, isLoading: isCommentsLoading } = useQuery({
    queryKey: ["campaignComments", selectedCampaignId],
    queryFn: () => CampaignService.getCampaignComments(selectedCampaignId as string),
    enabled: !!selectedCampaignId,
  });

  const campaigns = data?.data || [];
  const campaignComments = commentsData?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Campaigns</h2>
          <p className="text-muted-foreground mt-2">
            Manage your Instagram post watchers and DMs.
          </p>
        </div>
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild>
            <Button className="blue-glow bg-primary hover:bg-primary/90 text-primary-foreground">
              <Plus className="w-4 h-4 mr-2" />
              New Campaign
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create Campaign</DialogTitle>
              <DialogDescription>
                Set up a new Instagram post to watch for comments.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit as any)} className="space-y-4">
                <FormField
                  control={form.control as any}
                  name="instagram_media_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Instagram Media ID</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. 1234567890" className="bg-black/20" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control as any}
                  name="keyword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Trigger Keyword</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. COURSE" className="bg-black/20" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control as any}
                  name="payment_link"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Payment Link</FormLabel>
                      <FormControl>
                        <Input placeholder="https://buy.stripe.com/..." className="bg-black/20" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control as any}
                  name="telegram_group_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Telegram Group ID</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. -100123456" className="bg-black/20" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control as any}
                  name="subscription_days"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subscription Days</FormLabel>
                      <FormControl>
                        <Input type="number" className="bg-black/20" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <DialogFooter>
                  <Button type="submit" disabled={createMutation.isPending} className="w-full mt-4">
                    {createMutation.isPending ? "Creating..." : "Create Campaign"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-[200px] w-full rounded-xl bg-white/5" />
          ))
        ) : campaigns.length === 0 ? (
          <div className="col-span-full py-12 text-center text-muted-foreground bg-white/5 rounded-xl border border-white/10">
            No campaigns found. Create one to get started.
          </div>
        ) : (
          campaigns.map((campaign, index) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card 
                className="glass-card flex flex-col h-full hover:border-primary/50 transition-colors cursor-pointer"
                onClick={() => setSelectedCampaignId(campaign.id)}
              >
                <CardContent className="p-6 flex flex-col h-full space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <Badge variant={campaign.status === "active" ? "default" : "secondary"}>
                        {campaign.status}
                      </Badge>
                      <h3 className="font-semibold text-lg mt-2 flex items-center">
                        <span className="text-muted-foreground mr-2">#</span>
                        {campaign.keyword}
                      </h3>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteId(campaign.id);
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="flex-1 space-y-2 text-sm text-muted-foreground">
                    <p className="truncate">
                      <span className="font-medium text-white">Media ID:</span> {campaign.instagram_media_id}
                    </p>
                    <p className="flex items-center gap-1">
                      <span className="font-medium text-white">Payment:</span> 
                      <a 
                        href={campaign.payment_link} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-blue-400 hover:underline inline-flex items-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Link <ExternalLink className="w-3 h-3 ml-1" />
                      </a>
                    </p>
                    <p>
                      <span className="font-medium text-white">Telegram Group:</span> {campaign.telegram_group_id}
                    </p>
                    <p>
                      <span className="font-medium text-white">Duration:</span> {campaign.subscription_days} days
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground pt-4 border-t border-white/10">
                    Created: {new Date(campaign.created_at).toLocaleDateString()}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </div>

      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent className="glass-card sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Delete Campaign</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this campaign? This action will pause watching the post.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4 flex space-x-2 justify-end">
            <Button variant="ghost" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button
              variant="destructive"
              onClick={() => deleteId && deleteMutation.mutate(deleteId)}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Sheet open={!!selectedCampaignId} onOpenChange={(open) => !open && setSelectedCampaignId(null)}>
        <SheetContent side="right" className="bg-background/95 backdrop-blur-xl border-l border-white/10 sm:max-w-xl w-full overflow-y-auto">
          <SheetHeader className="mb-6">
            <SheetTitle className="text-2xl">Campaign Comments</SheetTitle>
            <SheetDescription>
              All comments tracked for this campaign.
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-6">
            <div className="glass-card overflow-hidden">
              <Table>
                <TableHeader className="bg-black/20">
                  <TableRow className="border-white/10 hover:bg-transparent">
                    <TableHead>User</TableHead>
                    <TableHead>Comment</TableHead>
                    <TableHead>DM Sent</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isCommentsLoading ? (
                    <TableRow className="border-white/10">
                      <TableCell colSpan={4} className="text-center py-8">
                        <Skeleton className="h-4 w-full bg-white/5" />
                      </TableCell>
                    </TableRow>
                  ) : campaignComments.length === 0 ? (
                    <TableRow className="border-white/10 hover:bg-transparent">
                      <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                        No comments found for this campaign.
                      </TableCell>
                    </TableRow>
                  ) : (
                    campaignComments.map((comment: CommentResponse) => (
                      <TableRow key={comment.id} className="border-white/10 hover:bg-white/5">
                        <TableCell className="font-medium whitespace-nowrap">@{comment.instagram_user_id}</TableCell>
                        <TableCell className="max-w-[200px] truncate text-muted-foreground">
                          {comment.comment_text}
                        </TableCell>
                        <TableCell>
                          {comment.dm_sent ? (
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                          ) : (
                            <XCircle className="w-5 h-5 text-muted-foreground" />
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="sm"
                            variant="secondary"
                            className="bg-blue-600 hover:bg-blue-700 text-white border-blue-500/50"
                            disabled={sendDmMutation.isPending || comment.dm_sent}
                            onClick={() => sendDmMutation.mutate({ comment_id: comment.id })}
                          >
                            Send DM
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
