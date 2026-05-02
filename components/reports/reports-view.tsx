'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Users,
  TrendingUp,
  IndianRupee,
  Calendar,
  CheckCircle2,
  XCircle,
  BarChart3,
  PieChart,
} from 'lucide-react'
import { students, batches, attendanceRecords, payments, formatCurrency } from '@/lib/data'
import { useState } from 'react'

export function ReportsView() {
  const [period, setPeriod] = useState('month')

  // Calculate stats
  const totalStudents = students.length
  const paidStudents = students.filter(s => s.feeStatus === 'paid').length
  const totalRevenue = payments.reduce((acc, p) => acc + p.amount, 0)
  const presentRecords = attendanceRecords.filter(a => a.status === 'present').length
  const totalRecords = attendanceRecords.length
  const attendanceRate = totalRecords > 0 ? Math.round((presentRecords / totalRecords) * 100) : 0

  return (
    <div className="space-y-6">
      {/* Period Selector */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Overview Reports</h2>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-[150px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="quarter">This Quarter</SelectItem>
            <SelectItem value="year">This Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="py-4">
          <CardContent className="flex items-center gap-4">
            <div className="rounded-lg bg-primary/10 p-3">
              <Users className="size-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Students</p>
              <p className="text-2xl font-bold">{totalStudents}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="py-4">
          <CardContent className="flex items-center gap-4">
            <div className="rounded-lg bg-success/10 p-3">
              <IndianRupee className="size-5 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <p className="text-2xl font-bold">{formatCurrency(totalRevenue)}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="py-4">
          <CardContent className="flex items-center gap-4">
            <div className="rounded-lg bg-chart-2/10 p-3">
              <CheckCircle2 className="size-5 text-chart-2" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Attendance Rate</p>
              <p className="text-2xl font-bold">{attendanceRate}%</p>
            </div>
          </CardContent>
        </Card>
        <Card className="py-4">
          <CardContent className="flex items-center gap-4">
            <div className="rounded-lg bg-chart-4/10 p-3">
              <Calendar className="size-5 text-chart-4" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Batches</p>
              <p className="text-2xl font-bold">{batches.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Reports */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Batch Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="size-5" />
              Batch Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {batches.map(batch => {
                const batchStudents = batch.studentIds.length
                const batchRevenue = batchStudents * batch.fee
                const paidCount = students.filter(
                  s => batch.studentIds.includes(s.id) && s.feeStatus === 'paid'
                ).length
                const collectionRate = batchStudents > 0 ? Math.round((paidCount / batchStudents) * 100) : 0

                return (
                  <div key={batch.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{batch.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {batchStudents} students • {formatCurrency(batchRevenue)}/mo potential
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          collectionRate >= 80
                            ? 'bg-success/10 text-success'
                            : collectionRate >= 50
                            ? 'bg-warning/10 text-warning'
                            : 'bg-destructive/10 text-destructive'
                        }
                      >
                        {collectionRate}% collected
                      </Badge>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${collectionRate}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Fee Collection Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="size-5" />
              Fee Collection Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex justify-center gap-8">
                <div className="text-center">
                  <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-success/10">
                    <CheckCircle2 className="size-8 text-success" />
                  </div>
                  <p className="mt-2 text-2xl font-bold">{paidStudents}</p>
                  <p className="text-sm text-muted-foreground">Paid</p>
                </div>
                <div className="text-center">
                  <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-warning/10">
                    <TrendingUp className="size-8 text-warning" />
                  </div>
                  <p className="mt-2 text-2xl font-bold">
                    {students.filter(s => s.feeStatus === 'pending').length}
                  </p>
                  <p className="text-sm text-muted-foreground">Pending</p>
                </div>
                <div className="text-center">
                  <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-destructive/10">
                    <XCircle className="size-8 text-destructive" />
                  </div>
                  <p className="mt-2 text-2xl font-bold">
                    {students.filter(s => s.feeStatus === 'overdue').length}
                  </p>
                  <p className="text-sm text-muted-foreground">Overdue</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Collection Rate</span>
                  <span className="font-medium">
                    {Math.round((paidStudents / totalStudents) * 100)}%
                  </span>
                </div>
                <div className="flex h-3 overflow-hidden rounded-full bg-muted">
                  <div
                    className="bg-success transition-all"
                    style={{
                      width: `${(paidStudents / totalStudents) * 100}%`,
                    }}
                  />
                  <div
                    className="bg-warning transition-all"
                    style={{
                      width: `${
                        (students.filter(s => s.feeStatus === 'pending').length / totalStudents) *
                        100
                      }%`,
                    }}
                  />
                  <div
                    className="bg-destructive transition-all"
                    style={{
                      width: `${
                        (students.filter(s => s.feeStatus === 'overdue').length / totalStudents) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Attendance Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="size-5" />
              Attendance Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {batches.map(batch => {
                const batchAttendance = attendanceRecords.filter(a => a.batchId === batch.id)
                const present = batchAttendance.filter(a => a.status === 'present').length
                const total = batchAttendance.length
                const rate = total > 0 ? Math.round((present / total) * 100) : 0

                return (
                  <div key={batch.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{batch.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {present}/{total} present
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className={`h-full rounded-full transition-all ${
                            rate >= 80
                              ? 'bg-success'
                              : rate >= 60
                              ? 'bg-warning'
                              : 'bg-destructive'
                          }`}
                          style={{ width: `${rate}%` }}
                        />
                      </div>
                      <span className="w-12 text-right text-sm font-medium">{rate}%</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Top Students */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="size-5" />
              Top Paying Students
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[...students]
                .sort((a, b) => b.paidFees - a.paidFees)
                .slice(0, 5)
                .map((student, index) => (
                  <div
                    key={student.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex size-8 items-center justify-center rounded-full text-sm font-bold ${
                          index === 0
                            ? 'bg-chart-4/20 text-chart-4'
                            : index === 1
                            ? 'bg-muted text-muted-foreground'
                            : index === 2
                            ? 'bg-chart-5/20 text-chart-5'
                            : 'bg-muted/50 text-muted-foreground'
                        }`}
                      >
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium">{student.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {student.batchIds.length} batch{student.batchIds.length > 1 ? 'es' : ''}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-success">
                        {formatCurrency(student.paidFees)}
                      </p>
                      <Badge
                        variant="outline"
                        className={
                          student.feeStatus === 'paid'
                            ? 'bg-success/10 text-success text-xs'
                            : 'bg-warning/10 text-warning text-xs'
                        }
                      >
                        {student.feeStatus}
                      </Badge>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
