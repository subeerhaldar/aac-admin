'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, Users } from 'lucide-react'
import { batches, formatTime } from '@/lib/data'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const dayColors: Record<string, string> = {
  Monday: 'bg-primary/10 border-primary/20 text-primary',
  Tuesday: 'bg-chart-2/10 border-chart-2/20 text-chart-2',
  Wednesday: 'bg-chart-4/10 border-chart-4/20 text-chart-4',
  Thursday: 'bg-chart-3/10 border-chart-3/20 text-chart-3',
  Friday: 'bg-chart-5/10 border-chart-5/20 text-chart-5',
  Saturday: 'bg-success/10 border-success/20 text-success',
}

interface ScheduleItem {
  batchId: string
  batchName: string
  subject: string
  grade: string
  startTime: string
  endTime: string
  studentCount: number
}

function getScheduleForDay(day: string): ScheduleItem[] {
  const items: ScheduleItem[] = []
  
  batches.forEach(batch => {
    const scheduleForDay = batch.schedule.find(s => s.day === day)
    if (scheduleForDay) {
      items.push({
        batchId: batch.id,
        batchName: batch.name,
        subject: batch.subject,
        grade: batch.grade,
        startTime: scheduleForDay.startTime,
        endTime: scheduleForDay.endTime,
        studentCount: batch.studentIds.length,
      })
    }
  })
  
  return items.sort((a, b) => a.startTime.localeCompare(b.startTime))
}

export function ScheduleView() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="size-5" />
          Weekly Schedule
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {days.map(day => {
            const scheduleItems = getScheduleForDay(day)
            const hasClasses = scheduleItems.length > 0
            
            return (
              <div
                key={day}
                className={`rounded-lg border p-4 ${hasClasses ? '' : 'opacity-50'}`}
              >
                <h3 className="mb-3 font-semibold">{day}</h3>
                {hasClasses ? (
                  <div className="space-y-3">
                    {scheduleItems.map((item, idx) => (
                      <div
                        key={`${item.batchId}-${idx}`}
                        className={`rounded-md border p-3 ${dayColors[day]}`}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium">{item.batchName}</p>
                            <p className="text-xs opacity-80">Grade {item.grade}</p>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            <Users className="mr-1 size-3" />
                            {item.studentCount}
                          </Badge>
                        </div>
                        <p className="mt-2 text-sm">
                          {formatTime(item.startTime)} - {formatTime(item.endTime)}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No classes</p>
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
