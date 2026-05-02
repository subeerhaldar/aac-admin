'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Users, CalendarDays, IndianRupee, AlertCircle, TrendingUp } from 'lucide-react'
import { students, batches, formatCurrency } from '@/lib/data'

export function StatsCards() {
  const totalStudents = students.length
  const activeBatches = batches.length
  const monthlyRevenue = students.reduce((acc, s) => acc + s.paidFees, 0)
  const pendingFees = students
    .filter(s => s.feeStatus !== 'paid')
    .reduce((acc, s) => acc + (s.totalFees - s.paidFees), 0)

  const stats = [
    {
      name: 'Total Students',
      value: totalStudents.toString(),
      change: '+2 this month',
      icon: Users,
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
    },
    {
      name: 'Active Batches',
      value: activeBatches.toString(),
      change: 'All running',
      icon: CalendarDays,
      iconBg: 'bg-success/10',
      iconColor: 'text-success',
    },
    {
      name: 'Monthly Revenue',
      value: formatCurrency(monthlyRevenue),
      change: '+12% from last month',
      icon: IndianRupee,
      iconBg: 'bg-chart-2/10',
      iconColor: 'text-chart-2',
    },
    {
      name: 'Pending Fees',
      value: formatCurrency(pendingFees),
      change: '3 students pending',
      icon: AlertCircle,
      iconBg: 'bg-warning/10',
      iconColor: 'text-warning',
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.name} className="py-4">
          <CardContent className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
              <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <TrendingUp className="size-3" />
                {stat.change}
              </div>
            </div>
            <div className={`rounded-lg p-2.5 ${stat.iconBg}`}>
              <stat.icon className={`size-5 ${stat.iconColor}`} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
