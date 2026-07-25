import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { LeadService } from "@/api/services";
import type { CommentResponse } from "@/api/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, CheckCircle2, XCircle, Info } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function Leads() {
  const { data, isLoading } = useQuery({
    queryKey: ["leads"],
    queryFn: LeadService.getLeads,
  });

  const [search, setSearch] = useState("");
  const [intentFilter, setIntentFilter] = useState("all");
  const [dmFilter, setDmFilter] = useState("all");
  const [selectedLead, setSelectedLead] = useState<CommentResponse | null>(null);

  const leads = data?.data || [];

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch = lead.instagram_user_id.toLowerCase().includes(search.toLowerCase()) ||
                            lead.comment_text.toLowerCase().includes(search.toLowerCase());
      
      const matchesIntent = intentFilter === "all" || lead.intent === intentFilter;
      
      let matchesDm = true;
      if (dmFilter === "sent") matchesDm = lead.dm_sent === true;
      if (dmFilter === "pending") matchesDm = lead.dm_sent === false;

      return matchesSearch && matchesIntent && matchesDm;
    });
  }, [leads, search, intentFilter, dmFilter]);

  const getIntentColor = (intent?: string | null) => {
    switch (intent?.toLowerCase()) {
      case "interested":
        return "bg-green-500/20 text-green-400 border-green-500/50";
      case "not_interested":
        return "bg-red-500/20 text-red-400 border-red-500/50";
      case "question":
        return "bg-blue-500/20 text-blue-400 border-blue-500/50";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/50";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Leads</h2>
          <p className="text-muted-foreground mt-2">
            AI-analyzed comments and DM statuses.
          </p>
        </div>
      </div>

      <div className="glass-card p-4 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search users or comments..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-black/20 border-white/10"
          />
        </div>
        <Select value={intentFilter} onValueChange={setIntentFilter}>
          <SelectTrigger className="w-[180px] bg-black/20 border-white/10">
            <SelectValue placeholder="Filter by Intent" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Intents</SelectItem>
            <SelectItem value="interested">Interested</SelectItem>
            <SelectItem value="not_interested">Not Interested</SelectItem>
            <SelectItem value="question">Question</SelectItem>
          </SelectContent>
        </Select>
        <Select value={dmFilter} onValueChange={setDmFilter}>
          <SelectTrigger className="w-[180px] bg-black/20 border-white/10">
            <SelectValue placeholder="Filter by DM Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All DM Status</SelectItem>
            <SelectItem value="sent">Sent</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="glass-card overflow-hidden">
        <Table>
          <TableHeader className="bg-black/20">
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead>User</TableHead>
              <TableHead className="w-1/3">Comment</TableHead>
              <TableHead>Intent</TableHead>
              <TableHead>Confidence</TableHead>
              <TableHead>DM Sent</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i} className="border-white/10">
                  <TableCell><Skeleton className="h-4 w-24 bg-white/5" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-full bg-white/5" /></TableCell>
                  <TableCell><Skeleton className="h-6 w-20 bg-white/5 rounded-full" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-12 bg-white/5" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-8 bg-white/5" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-24 bg-white/5" /></TableCell>
                  <TableCell><Skeleton className="h-8 w-8 ml-auto bg-white/5 rounded-md" /></TableCell>
                </TableRow>
              ))
            ) : filteredLeads.length === 0 ? (
              <TableRow className="border-white/10 hover:bg-transparent">
                <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                  No leads found matching your criteria.
                </TableCell>
              </TableRow>
            ) : (
              filteredLeads.map((lead) => (
                <TableRow key={lead.id} className="border-white/10 hover:bg-white/5 cursor-pointer" onClick={() => setSelectedLead(lead)}>
                  <TableCell className="font-medium">@{lead.instagram_user_id}</TableCell>
                  <TableCell className="max-w-xs truncate text-muted-foreground">
                    {lead.comment_text}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getIntentColor(lead.intent)}>
                      {lead.intent || "Unknown"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {lead.confidence ? `${(lead.confidence * 100).toFixed(0)}%` : "-"}
                  </TableCell>
                  <TableCell>
                    {lead.dm_sent ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-muted-foreground" />
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground whitespace-nowrap">
                    {new Date(lead.created_at).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end items-center text-primary hover:text-primary/80 transition-colors">
                      <Info className="w-4 h-4" />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Sheet open={!!selectedLead} onOpenChange={(open) => !open && setSelectedLead(null)}>
        <SheetContent side="right" className="bg-background/95 backdrop-blur-xl border-l border-white/10 sm:max-w-md w-full overflow-y-auto">
          {selectedLead && (
            <>
              <SheetHeader className="mb-6">
                <SheetTitle className="text-2xl">Lead Details</SheetTitle>
                <SheetDescription>
                  Full information for @{selectedLead.instagram_user_id}
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-6">
                <div className="space-y-1">
                  <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Comment</h4>
                  <p className="text-white p-3 bg-white/5 rounded-md border border-white/10">
                    "{selectedLead.comment_text}"
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Intent</h4>
                    <div>
                      <Badge variant="outline" className={getIntentColor(selectedLead.intent)}>
                        {selectedLead.intent || "Unknown"}
                      </Badge>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Confidence</h4>
                    <p className="text-white text-lg font-semibold">
                      {selectedLead.confidence ? `${(selectedLead.confidence * 100).toFixed(1)}%` : "N/A"}
                    </p>
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">AI Reasoning</h4>
                  <p className="text-muted-foreground text-sm">
                    {selectedLead.intent_reason || "No reasoning provided by AI."}
                  </p>
                </div>

                <div className="space-y-1">
                  <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">DM Status</h4>
                  <div className="flex items-center gap-2">
                    {selectedLead.dm_sent ? (
                      <><CheckCircle2 className="w-5 h-5 text-green-500" /> <span className="text-green-500 font-medium">Sent</span></>
                    ) : (
                      <><XCircle className="w-5 h-5 text-muted-foreground" /> <span className="text-muted-foreground font-medium">Not Sent</span></>
                    )}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 text-xs text-muted-foreground">
                  <p>Comment ID: {selectedLead.instagram_comment_id}</p>
                  <p>Campaign ID: {selectedLead.campaign_id}</p>
                  <p>Recorded at: {new Date(selectedLead.created_at).toLocaleString()}</p>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
