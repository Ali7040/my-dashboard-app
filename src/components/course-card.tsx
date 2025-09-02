
import { Card, CardContent } from "@/components/ui/card"

interface CourseCardProps {
  title: string
  color: string
  textColor?: string
  icon?: string
}

export function CourseCard({ title, color, textColor = "white", icon }: CourseCardProps) {
  return (
    <Card className="p-0 overflow-hidden hover:scale-105 transition-transform duration-200">
      <CardContent className="p-0">
        <div
          className="p-4 flex items-center justify-between relative"
          style={{ backgroundColor: color, color: textColor }}
        >
          <div className="flex items-center gap-2">
            
            {icon && <div className="text-lg opacity-80 flex-shrink-0">{icon}</div>}
            <div className="min-w-0">
              <span className="font-semibold text-sm leading-tight truncate block">
                {title}
              </span>
            </div>
          </div>
          
          <div className="absolute top-2 right-2 text-white/60">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}