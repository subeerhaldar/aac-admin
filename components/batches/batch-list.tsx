'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Users, Clock, IndianRupee, Calendar, Edit2 } from 'lucide-react'
import { batches, formatTime, formatCurrency } from '@/lib/data'

const subjectColors: Record<string, string> = {
  Mathematics: 'bg-primary/10 text-primary border-primary/20',
  Science: 'bg-chart-2/10 text-chart-2 border-chart-2/20',
  English: 'bg-chart-4/10 text-chart-4 border-chart-4/20',
}

export function BatchList() {
  const grades = [...new Set(batches.map(b => b.grade))].sort()

  return (
    <Tabs defaultValue="all" className="space-y-4">
      <TabsList>
        <TabsTrigger value="all">All Batches</TabsTrigger>
        {grades.map(grade => (
          <TabsTrigger key={grade} value={`grade-${grade}`}>
            Grade {grade}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="all" className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {batches.map(batch => (
            <BatchCard key={batch.id} batch={batch} />
          ))}
        </div>
      </TabsContent>

      {grades.map(grade => (
        <TabsContent key={grade} value={`grade-${grade}`} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {batches
              .filter(b => b.grade === grade)
              .map(batch => (
                <BatchCard key={batch.id} batch={batch} />
              ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}

interface BatchCardProps {
  batch: (typeof batches)[0]
}

function BatchCard({ batch }: BatchCardProps) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{batch.name}</CardTitle>
            <Badge
              variant="outline"
              className={subjectColors[batch.subject] || 'bg-muted'}
            >
              {batch.subject}
            </Badge>
          </div>
          <Button variant="ghost" size="icon" className="size-8">
            <Edit2 className="size-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-sm">
            <Users className="size-4 text-muted-foreground" />
            <span>{batch.studentIds.length} Students</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <IndianRupee className="size-4 text-muted-foreground" />
            <span>{formatCurrency(batch.fee)}/mo</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Calendar className="size-4 text-muted-foreground" />
            <span>Schedule</span>
          </div>
          <div className="space-y-1.5 pl-6">
            {batch.schedule.map((slot, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="size-3" />
                <span>
                  {slot.day}: {formatTime(slot.startTime)} - {formatTime(slot.endTime)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
