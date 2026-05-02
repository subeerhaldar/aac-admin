'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Activity, UserPlus, IndianRupee, Calendar } from 'lucide-react'

const activities = [
  {
    id: '1',
    type: 'payment',
    message: 'Aarav Sharma paid ₹5,000 for March 2024',
    time: '2 hours ago',
    icon: IndianRupee,
    color: 'text-success',
    bg: 'bg-success/10',
  },
  {
    id: '2',
    type: 'student',
    message: 'New student Sneha Gupta enrolled',
    time: '5 hours ago',
    icon: UserPlus,
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    id: '3',
    type: 'batch',
    message: 'Grade 10 Math class completed for today',
    time: '6 hours ago',
    icon: Calendar,
    color: 'text-chart-2',
    bg: 'bg-chart-2/10',
  },
  {
    id: '4',
    type: 'payment',
    message: 'Rohan Mehta paid ₹2,500 partial payment',
    time: '1 day ago',
    icon: IndianRupee,
    color: 'text-warning',
    bg: 'bg-warning/10',
  },
  {
    id: '5',
    type: 'student',
    message: 'Ananya Singh enrolled in Grade 9 English',
    time: '2 days ago',
    icon: UserPlus,
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
]

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="size-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map(activity => (
            <div key={activity.id} className="flex items-start gap-3">
              <div className={`rounded-full p-2 ${activity.bg}`}>
                <activity.icon className={`size-4 ${activity.color}`} />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-tight">{activity.message}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
