import { Sidebar } from '@/components/dashboard/sidebar'
import { BatchList } from '@/components/batches/batch-list'
import { AddBatchDialog } from '@/components/batches/add-batch-dialog'

export default function BatchesPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 md:ml-64">
        <div className="p-4 pt-16 md:p-8 md:pt-8">
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Batches</h1>
              <p className="text-muted-foreground">
                View and manage your class batches and schedules.
              </p>
            </div>
            <AddBatchDialog />
          </div>

          {/* Batch List */}
          <BatchList />
        </div>
      </main>
    </div>
  )
}
