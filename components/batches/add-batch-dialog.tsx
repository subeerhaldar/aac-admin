'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus, Trash2 } from 'lucide-react'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const subjects = ['Mathematics', 'Science', 'English', 'Physics', 'Chemistry', 'Biology', 'History']
const grades = ['6', '7', '8', '9', '10', '11', '12']

interface ScheduleSlot {
  day: string
  startTime: string
  endTime: string
}

export function AddBatchDialog() {
  const [open, setOpen] = useState(false)
  const [schedule, setSchedule] = useState<ScheduleSlot[]>([
    { day: 'Monday', startTime: '16:00', endTime: '17:30' },
  ])

  const addScheduleSlot = () => {
    setSchedule(prev => [...prev, { day: 'Tuesday', startTime: '16:00', endTime: '17:30' }])
  }

  const removeScheduleSlot = (index: number) => {
    setSchedule(prev => prev.filter((_, i) => i !== index))
  }

  const updateScheduleSlot = (index: number, field: keyof ScheduleSlot, value: string) => {
    setSchedule(prev =>
      prev.map((slot, i) => (i === index ? { ...slot, [field]: value } : slot))
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would save to a database
    setOpen(false)
    setSchedule([{ day: 'Monday', startTime: '16:00', endTime: '17:30' }])
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 size-4" />
          Create Batch
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle>Create New Batch</DialogTitle>
          <DialogDescription>
            Set up a new class batch with schedule and fee details.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="batchName">Batch Name</Label>
              <Input id="batchName" placeholder="e.g., Grade 10 Math" required />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map(subject => (
                      <SelectItem key={subject} value={subject.toLowerCase()}>
                        {subject}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="grade">Grade</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select grade" />
                  </SelectTrigger>
                  <SelectContent>
                    {grades.map(grade => (
                      <SelectItem key={grade} value={grade}>
                        Grade {grade}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fee">Monthly Fee (₹)</Label>
              <Input id="fee" type="number" placeholder="4000" required />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Class Schedule</Label>
                <Button type="button" variant="outline" size="sm" onClick={addScheduleSlot}>
                  <Plus className="mr-1 size-3" />
                  Add Day
                </Button>
              </div>
              <div className="space-y-3">
                {schedule.map((slot, index) => (
                  <div key={index} className="flex items-end gap-2">
                    <div className="flex-1">
                      <Select
                        value={slot.day}
                        onValueChange={value => updateScheduleSlot(index, 'day', value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {days.map(day => (
                            <SelectItem key={day} value={day}>
                              {day}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="w-24">
                      <Input
                        type="time"
                        value={slot.startTime}
                        onChange={e => updateScheduleSlot(index, 'startTime', e.target.value)}
                      />
                    </div>
                    <span className="pb-2 text-muted-foreground">to</span>
                    <div className="w-24">
                      <Input
                        type="time"
                        value={slot.endTime}
                        onChange={e => updateScheduleSlot(index, 'endTime', e.target.value)}
                      />
                    </div>
                    {schedule.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="shrink-0 text-destructive hover:text-destructive"
                        onClick={() => removeScheduleSlot(index)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Batch</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
