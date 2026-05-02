import { Sidebar } from '@/components/dashboard/sidebar'
import { StudentTable } from '@/components/students/student-table'
import { AddStudentDialog } from '@/components/students/add-student-dialog'

export default function StudentsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 md:ml-64">
        <div className="p-4 pt-16 md:p-8 md:pt-8">
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Students</h1>
              <p className="text-muted-foreground">
                Manage your students and their batch assignments.
              </p>
            </div>
            <AddStudentDialog />
          </div>

          {/* Student Table */}
          <StudentTable />
        </div>
      </main>
    </div>
  )
}
