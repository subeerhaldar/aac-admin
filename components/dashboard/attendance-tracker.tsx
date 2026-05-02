'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, XCircle, ClipboardList, UserCheck, UserX } from 'lucide-react'
import { batches, getBatchStudents, type Student } from '@/lib/data'
import { cn } from '@/lib/utils'

interface AttendanceState {
  [studentId: string]: 'present' | 'absent' | undefined
}

export function AttendanceTracker() {
  const [selectedBatch, setSelectedBatch] = useState<string>(batches[0]?.id || '')
  const [attendance, setAttendance] = useState<AttendanceState>({})
  const [saved, setSaved] = useState(false)

  const batchStudents = selectedBatch ? getBatchStudents(selectedBatch) : []

  const handleAttendanceChange = (studentId: string, status: 'present' | 'absent') => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: status,
    }))
    setSaved(false)
  }

  const handleSave = () => {
    // In a real app, this would save to a database
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleMarkAllPresent = () => {
    const newAttendance: AttendanceState = {}
    batchStudents.forEach(student => {
      newAttendance[student.id] = 'present'
    })
    setAttendance(newAttendance)
    setSaved(false)
  }

  const presentCount = Object.values(attendance).filter(s => s === 'present').length
  const absentCount = Object.values(attendance).filter(s => s === 'absent').length

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="size-5" />
            Attendance Tracker
          </CardTitle>
          <Select value={selectedBatch} onValueChange={setSelectedBatch}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Select batch" />
            </SelectTrigger>
            <SelectContent>
              {batches.map(batch => (
                <SelectItem key={batch.id} value={batch.id}>
                  {batch.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {batchStudents.length > 0 ? (
          <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-sm">
                  <UserCheck className="size-4 text-success" />
                  <span className="text-muted-foreground">Present:</span>
                  <span className="font-medium">{presentCount}</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm">
                  <UserX className="size-4 text-destructive" />
                  <span className="text-muted-foreground">Absent:</span>
                  <span className="font-medium">{absentCount}</span>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={handleMarkAllPresent}>
                Mark All Present
              </Button>
            </div>
            
            <div className="space-y-2">
              {batchStudents.map((student: Student) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 font-medium text-primary">
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium">{student.name}</p>
                      <p className="text-xs text-muted-foreground">{student.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className={cn(
                        'gap-1.5',
                        attendance[student.id] === 'present' &&
                          'bg-success/10 text-success hover:bg-success/20 hover:text-success'
                      )}
                      onClick={() => handleAttendanceChange(student.id, 'present')}
                    >
                      <CheckCircle2 className="size-4" />
                      <span className="hidden sm:inline">Present</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={cn(
                        'gap-1.5',
                        attendance[student.id] === 'absent' &&
                          'bg-destructive/10 text-destructive hover:bg-destructive/20 hover:text-destructive'
                      )}
                      onClick={() => handleAttendanceChange(student.id, 'absent')}
                    >
                      <XCircle className="size-4" />
                      <span className="hidden sm:inline">Absent</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 flex items-center justify-end gap-3">
              {saved && (
                <Badge className="bg-success text-success-foreground">
                  <CheckCircle2 className="mr-1 size-3" />
                  Saved successfully
                </Badge>
              )}
              <Button onClick={handleSave} disabled={Object.keys(attendance).length === 0}>
                Save Attendance
              </Button>
            </div>
          </>
        ) : (
          <p className="text-center text-muted-foreground">
            Select a batch to mark attendance
          </p>
        )}
      </CardContent>
    </Card>
  )
}
