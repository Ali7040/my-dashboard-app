
"use client";

import { useState } from "react";
import { DashboardSidebar } from "../components/dashboard-sidebar";
import { AnalyticsChart } from "../components/analytics-chart";
import { CourseCard } from "../components/course-card";
import { ActivityItem } from "../components/activity-item";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Search, Bell, RefreshCw, Mic } from "lucide-react";
import { Navbar } from "../components/navbar";

const courses = [
  { title: "Figma", color: "#8b5cf6", icon: "📐" },
  { title: "Coding 101", color: "#3b82f6", icon: "💻" },
  { title: "Workshops", color: "#f97316", icon: "🎯" },
  { title: "Basic CSS", color: "#10b981", icon: "🎨" },
  { title: "History", color: "#6b7280", icon: "📚" },
  { title: "Django", color: "#a855f7", icon: "🐍" },
];

const activities = [
  {
    title: "Top Candidate List",
    description: "You have 3 candidates to review",
    time: "2 min ago",
    initials: "TC",
    color: "#f59e0b",
  },
  {
    title: "Buy Candidate List Premium",
    description: "Unlock premium features",
    time: "1 hour ago",
    initials: "BC",
    color: "#10b981",
  },
  {
    title: "Top Candidate List",
    description: "Review completed applications",
    time: "2 hours ago",
    initials: "TC",
    color: "#f59e0b",
  },
  {
    title: "Top Candidate List",
    description: "New applications received",
    time: "3 hours ago",
    initials: "TC",
    color: "#f59e0b",
  },
];

const recommendations = [
  {
    title: "Geometry Basics",
    description: "Learn basic geometric shapes and formulas",
    icon: "📐",
  },
  {
    title: "Inferential Coding",
    description: "Advanced coding techniques and patterns",
    icon: "💻",
  },
  {
    title: "Advanced Science",
    description: "Explore complex scientific concepts",
    icon: "🔬",
  },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("learning");

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Left Sidebar */}
        <DashboardSidebar />

        <div className="flex-1 flex flex-col">
          <Navbar />


        {/* MAIN CONTENT */}
          <div className="flex-1 flex">
            <div className="flex-1 p-6">
              <div className="grid gap-6 h-full">
                <div className="col-span-8 space-y-6">
                  <Card className="bg-primary/10 border-primary/30 relative overflow-hidden">
                    <div className="absolute inset-0 rounded-[var(--radius)]">
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-primary/10 rounded-full blur-2xl animate-pulse"></div>
                    </div>

                    <CardContent className="p-6 relative z-10">
                      <div className="flex items-center gap-6">
                        <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center">
                          <span className="text-3xl">🦊</span>
                        </div>
                        <div className="flex-1">
                          <h2 className="text-2xl font-bold text-foreground mb-2">
                            Welcome back Tyler!
                          </h2>
                          <p className="text-muted-foreground mb-4">
                            You've reached 52% of your goal is reached today.
                            That's impressive!
                          </p>

                          <div className="relative">
                            <Mic className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                            <Input
                              placeholder="What can I help you with today?"
                              className="pl-10 pr-10 bg-background/50 border-input text-foreground placeholder:text-muted-foreground"
                            />
                            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground cursor-pointer" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="flex gap-3 bg-background border-b border-border">
                    <button
                      onClick={() => setActiveTab("learning")}
                      className={`px-4 py-2 text-xs rounded-tl rounded-tr font-medium transition-colors cursor-pointer ${
                        activeTab === "learning"
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      Time Spent Learning
                    </button>
                    <button
                      onClick={() => setActiveTab("progress")}
                      className={`px-4 py-2 text-xs rounded-tl rounded-tr font-medium transition-colors cursor-pointer ${
                        activeTab === "progress"
                          ? "bg-primary text-primary-foreground" 
                          : "text-muted-foreground hover:bg-muted" 
                      }`}
                    >
                      Latest Results
                    </button>
                  </div>

                  <div className="mt-2">
                    {activeTab === "learning" && (
                      <Card className="bg-card/50 backdrop-blur-sm border-border">
                        <CardHeader className="pb-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <CardTitle className="text-foreground text-lg">
                                Time Spent Learning
                              </CardTitle>
                              <p className="text-sm text-muted-foreground mt-1">
                                Latest Activity
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-xs text-foreground hover:text-primary transition-all duration-300 group"
                            >
                              View All
                              <svg
                                className="ml-1 w-3 h-3 transition-transform duration-300 group-hover:translate-y-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M19 9l-7 7-7-7"
                                />
                              </svg>
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <AnalyticsChart />
                          <div className="flex items-center justify-end gap-6 text-xs">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-green-500"></div>
                              <span className="text-muted-foreground">
                                New Users
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                              <span className="text-muted-foreground">
                                Returning
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                              <span className="text-muted-foreground">
                                Activity
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-gray-600"></div>
                              <span className="text-muted-foreground">
                                Bounce
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                    {activeTab === "progress" && (
                      <Card className="bg-card/50 backdrop-blur-sm border-border">
                        <CardHeader className="pb-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <CardTitle className="text-foreground text-lg">
                                Progress Overview
                              </CardTitle>
                              <p className="text-sm text-muted-foreground mt-1">
                                Weekly Trends
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-xs text-foreground hover:text-primary transition-all duration-300 group"
                            >
                              View All
                              <svg
                                className="ml-1 w-3 h-3 transition-transform duration-300 group-hover:translate-x-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M9 5l7 7-7 7"
                                />
                              </svg>
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="h-64 bg-secondary/30 rounded-lg flex items-center justify-center border border-border">
                            <span className="text-foreground">Progress Chart</span>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-foreground">
                        Your Saved Courses
                      </h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs text-foreground hover:text-primary transition-all duration-300 group"
                      >
                        View All
                        <svg
                          className="ml-1 w-3 h-3 transition-transform duration-300 group-hover:translate-x-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Button>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      {courses.map((course, index) => (
                        <CourseCard
                          key={index}
                          title={course.title}
                          color={course.color}
                          icon={course.icon}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      {/* right sidebar */}
        <div className="w-80 flex flex-col bg-background border-l border-border">
          <div className="m-[18px]">
            <Card className="bg-card border border-border hover:shadow-lg transition-all duration-300 cursor-pointer relative overflow-hidden">
              
              <div className="absolute inset-0 rounded-[var(--radius)]">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
              </div>
              <CardContent className="p-4 relative z-10">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage
                      src="/diverse-user-avatars.png"
                      alt="User"
                    />
                    <AvatarFallback>WG</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-medium text-foreground">WITTY GENIC</h4>
                    <p className="text-xs text-muted-foreground">Premium User</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex-1 overflow-y-auto px-[18px] pb-[18px]">
            <Card className="bg-transparent border-0 shadow-none">
              <CardHeader className="pb-3">
                <CardTitle className="text-foreground">
                  Recommended
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-0">
                {recommendations.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent/10 transition-colors"
                  >
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-sm flex-shrink-0">
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-foreground text-sm truncate">
                        {item.title}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1 truncate">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-transparent border-0 shadow-none mt-6">
              <CardHeader className="pb-3">
                <CardTitle className="text-foreground">
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-0">
                {activities.map((activity, index) => (
                  <ActivityItem
                    key={index}
                    title={activity.title}
                    description={activity.description}
                    time={activity.time}
                    initials={activity.initials}
                    color={activity.color}
                  />
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}