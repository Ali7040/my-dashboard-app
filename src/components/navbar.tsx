
import { Button } from "@/components/ui/button";
import { Search, Bell, Moon, Sun } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Navbar() {
  return (
    <header className="h-16 bg-card px-6 flex items-center justify-between border-b border-border z-10">
      <div className="flex items-center gap-6">
        <h1 className="text-2xl font-bold text-foreground">My Dashboard</h1>
        
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground">Friday, Sept 15, 2023</span>
        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <Bell className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <Search className="w-5 h-5" />
        </Button>
      </div>
    </header>
  );
}