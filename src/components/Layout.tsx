import { Link, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Megaphone,
  Users,
  CreditCard,
  Send,
  CalendarClock,
  Settings,
  Camera,
  Menu,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Sheet, SheetContent } from "./ui/sheet";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Campaigns", href: "/campaigns", icon: Megaphone },
  { name: "Leads", href: "/leads", icon: Users },
  { name: "Instagram", href: "/instagram", icon: Camera },
  { name: "Payments", href: "/payments", icon: CreditCard },
  { name: "Telegram", href: "/telegram", icon: Send },
  { name: "Scheduler", href: "/scheduler", icon: CalendarClock },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const NavLinks = ({ onClick }: { onClick?: () => void }) => (
    <div className="space-y-1">
      {navigation.map((item) => {
        const isActive = location.pathname.startsWith(item.href);
        return (
          <Link
            key={item.name}
            to={item.href}
            onClick={onClick}
            className={cn(
              "group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200",
              isActive
                ? "bg-primary/20 text-primary blue-glow"
                : "text-muted-foreground hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon
              className={cn(
                "mr-3 flex-shrink-0 h-5 w-5",
                isActive ? "text-primary" : "text-muted-foreground group-hover:text-white"
              )}
              aria-hidden="true"
            />
            {item.name}
          </Link>
        );
      })}
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile sidebar */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="w-64 bg-background/95 backdrop-blur-xl border-r border-white/10 p-0">
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-center h-16 px-4 border-b border-white/10">
              <h1 className="text-xl font-bold text-gradient">IntentDM AI</h1>
            </div>
            <div className="flex-1 px-3 py-4 overflow-y-auto">
              <NavLinks onClick={() => setSidebarOpen(false)} />
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Static sidebar for desktop */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64">
          <div className="flex flex-col flex-grow pt-5 pb-4 overflow-y-auto bg-white/5 backdrop-blur-xl border-r border-white/10">
            <div className="flex items-center flex-shrink-0 px-6 mb-6">
              <h1 className="text-2xl font-bold text-gradient tracking-tight">IntentDM AI</h1>
            </div>
            <div className="flex-1 px-4 mt-5 space-y-1">
              <NavLinks />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col flex-1 w-0 overflow-hidden">
        {/* Top Navbar */}
        <div className="relative z-10 flex flex-shrink-0 h-16 bg-background/80 backdrop-blur-xl border-b border-white/10">
          <button
            type="button"
            className="px-4 text-muted-foreground focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary md:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            <Menu className="w-6 h-6" aria-hidden="true" />
          </button>
          <div className="flex justify-end flex-1 px-4">
            <div className="flex items-center ml-4 md:ml-6">
              {/* Profile dropdown placeholder */}
              <Button variant="ghost" className="rounded-full">
                <span className="sr-only">View profile</span>
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                  A
                </div>
              </Button>
            </div>
          </div>
        </div>

        {/* Main content */}
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <div className="py-6">
            <div className="px-4 mx-auto max-w-7xl sm:px-6 md:px-8">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
