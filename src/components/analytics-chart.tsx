
"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { name: "Mon", v1: 4000, v2: 2400, v3: 2400 },
  { name: "Tue", v1: 3000, v2: 1398, v3: 2210},
  { name: "Wed", v1: 2000, v2: 9800, v3: 2290},
  { name: "Thu", v1: 2780, v2: 3908, v3: 2000},
  { name: "Fri", v1: 1890, v2: 4800, v3: 2181},
  { name: "Sat", v1: 2390, v2: 3800, v3: 2500},
  { name: "Sun", v1: 3490, v2: 4300, v3: 2100},
]

export function AnalyticsChart() {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 40 }}>
          <XAxis
            hide
            axisLine={false}
            tickLine={false}
          />
          <YAxis hide />
          <Bar 
            dataKey="v1" 
            stackId="a" 
            fill="#10b981" 
            barSize={20} 
            radius={[0, 0, 4, 4]} 
          />
          <Bar 
            dataKey="v2" 
            stackId="a" 
            fill="#3b82f6" 
            barSize={20} 
          />
          <Bar 
            dataKey="v3" 
            stackId="a" 
            fill="#f59e0b" 
            barSize={20} 
            radius={[4, 4, 0, 0]} 
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}