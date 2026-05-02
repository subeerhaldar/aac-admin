import { Sidebar } from '@/components/dashboard/sidebar'
import { ReportsView } from '@/components/reports/reports-view'

export default function ReportsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 md:ml-64">
        <div className="p-4 pt-16 md:p-8 md:pt-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Reports</h1>
            <p className="text-muted-foreground">
              View detailed analytics and performance reports.
            </p>
          </div>

          {/* Reports View */}
          <ReportsView />
        </div>
      </main>
    </div>
  )
}
