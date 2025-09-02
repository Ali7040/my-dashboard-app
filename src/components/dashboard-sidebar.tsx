
"use client";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Home, Users, Book, Settings, User, LogOut } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useDashboardTheme } from "../components/ThemeContext";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

export function DashboardSidebar() {
  // --- Use your custom Theme Context Hook ---
  const { resolvedTheme, setTheme } = useDashboardTheme();
  // --- End Use ---

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDarkMode = mounted ? resolvedTheme === 'dark' : false;

  const handleThemeChange = (checked: boolean) => {
    setTheme(checked ? "dark" : "light");
  };

  const sidebarItems = [
    { icon: <Home className="w-5 h-5" />, label: "Dashboard" },
    { icon: <Users className="w-5 h-5" />, label: "My Courses" },
    { icon: <Book className="w-5 h-5" />, label: "Workshops" },
    { icon: <Settings className="w-5 h-5" />, label: "Settings" },
    { icon: <User className="w-5 h-5" />, label: "My Profile" },
    { icon: <LogOut className="w-5 h-5" />, label: "Logout" },
  ];

  if (!mounted) {
    return (
      <div className="w-64 bg-white dark:bg-[#1d1638] text-foreground border-r border-border min-h-screen flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 dark:bg-purple-600 rounded-lg animate-pulse"></div>
          <div className="h-6 w-32 bg-gray-200 dark:bg-[#322067]/50 rounded animate-pulse"></div>
        </div>
        <div className="px-4 py-3 my-2 space-y-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-10 bg-gray-100 dark:bg-[#271756] rounded animate-pulse"></div>
          ))}
        </div>
        <div className="mt-9 px-4">
          <div className="h-32 bg-gray-100 dark:bg-[#271756] rounded-lg animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-64 text-foreground border-r border-border min-h-screen flex flex-col"
      style={{
        backgroundColor: isDarkMode
          ? 'hsl(var(--sidebar))'
          : 'rgb(var(--sidebar-gradient-start))'
      }}
    >
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
          <span className="text-xl text-white">🦊</span>
        </div>
        <h2 className="text-lg font-bold">My Dashboard</h2>
      </div>

      <div
        className="px-4 py-3 my-2 backdrop-blur-sm rounded-lg relative overflow-hidden transition-all duration-300 border border-border"
        style={{
          background: isDarkMode
            ? 'hsl(var(--sidebar-accent) / 0.2)' 
            : `linear-gradient(to bottom,
                rgb(var(--sidebar-gradient-start)) 0%,
                rgb(var(--sidebar-gradient-start)) 90%,
                rgb(var(--sidebar-gradient-end)) 100%)`,
        }}
      >
        <div className="absolute inset-0 rounded-lg">
          <div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl animate-pulse" // Keep Tailwind's animate-pulse
            style={{
              width: '160px',
              height: '160px',
              backgroundColor: isDarkMode
                ? 'hsl(var(--primary) / 0.4)'
                : 'rgb(var(--switch-thumb-light) / 0.1)',
            }}
          ></div>
        </div>

        <nav className="space-y-2 relative z-10">
          {sidebarItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              className="w-full justify-start text-foreground hover:bg-accent/50 transition-colors"
            >
              {item.icon}
              <span className="ml-3">{item.label}</span>
            </Button>
          ))}
        </nav>

        <div className="flex items-center justify-between pt-3 mt-2 border-t border-border relative z-10">
          <Label htmlFor="theme-toggle" className="text-sm text-foreground cursor-pointer">
            Dark Mode
          </Label>
          <Switch
            id="theme-toggle"
            checked={isDarkMode}
            onCheckedChange={handleThemeChange}
            className={'cursor-pointer ' + (isDarkMode ? "" : "light-theme-switch")}
          />
        </div>
      </div>

      <div className="mt-9 px-4">
        <Card
          className="border border-border relative overflow-hidden transition-all duration-300"
          style={{
            backgroundColor: isDarkMode
              ? 'hsl(var(--sidebar))'
              : 'rgb(var(--chatbot-card-bg))',
          }}
        >
          <div className="absolute inset-0 rounded-lg">
            <div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl animate-pulse" // Keep Tailwind's animate-pulse
              style={{
                width: '128px',
                height: '128px',
                backgroundColor: isDarkMode
                  ? 'hsl(var(--primary) / 0.5)'
                  : 'rgb(var(--switch-thumb-light) / 0.2)',
              }}
            ></div>
          </div>

          <CardContent className="p-4 relative z-10">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs">🤖</span>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Need help?</p>
                <p className="text-xs text-muted-foreground/80">Chat with our AI assistant</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full text-foreground border border-border hover:bg-accent/50"
            >
              Chat Now
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}