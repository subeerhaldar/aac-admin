import { Sidebar } from '@/components/dashboard/sidebar'
import { FeeManagement } from '@/components/fees/fee-management'

export default function FeesPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 md:ml-64">
        <div className="p-4 pt-16 md:p-8 md:pt-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Fee Management</h1>
            <p className="text-muted-foreground">
              Track payments and manage student fees.
            </p>
          </div>

          {/* Fee Management */}
          <FeeManagement />
        </div>
      </main>
    </div>
  )
}
