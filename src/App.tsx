import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import { Layout } from "@/components/Layout";
import { Dashboard } from "@/pages/Dashboard";
import { Campaigns } from "@/pages/Campaigns";
import { Leads } from "@/pages/Leads";
import { InstagramOperations } from "@/pages/InstagramOperations";
import { Payments } from "@/pages/Payments";
import { Telegram } from "@/pages/Telegram";
import { Scheduler } from "@/pages/Scheduler";
import { Settings } from "@/pages/Settings";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="campaigns" element={<Campaigns />} />
            <Route path="leads" element={<Leads />} />
            <Route path="instagram" element={<InstagramOperations />} />
            <Route path="payments" element={<Payments />} />
            <Route path="telegram" element={<Telegram />} />
            <Route path="scheduler" element={<Scheduler />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster theme="dark" />
    </QueryClientProvider>
  );
}

export default App;
