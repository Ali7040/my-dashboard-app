import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface ActivityItemProps {
  title: string
  description: string
  time: string
  avatar?: string
  initials: string
  color?: string
}

export function ActivityItem({ title, description, time, avatar, initials, color = "#6b7280" }: ActivityItemProps) {
  return (
    <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-accent/20 transition-colors">
      <Avatar className="w-8 h-8" style={{ backgroundColor: color }}>
        <AvatarImage src={avatar || "/placeholder.svg"} />
        <AvatarFallback className="text-xs text-white font-medium" style={{ backgroundColor: color }}>
          {initials}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground leading-tight">{title}</p>
        <p className="text-xs text-muted-foreground leading-tight">{description}</p>
        <p className="text-xs text-muted-foreground mt-1">{time}</p>
      </div>
    </div>
  )
}
