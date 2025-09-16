import { AuthGuard } from "@/lib/auth/auth-guard"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { AnalyticsCards } from "@/components/dashboard/analytics-cards"
import { DashboardCharts } from "@/components/dashboard/charts"
import { MainLayout } from "@/components/layout/main-layout"

export default function DashboardPage() {
  return (
    <AuthGuard>
      <MainLayout>
        <DashboardLayout>
          <div className="p-6 space-y-6">
            {/* Page Header */}
            <div>
              <h1 className="text-3xl font-bold text-balance">Dashboard</h1>
              <p className="text-muted-foreground">
                Overview of Forest Rights Act claims, analytics, and system performance with AI-powered insights
              </p>
            </div>

            {/* Analytics Cards */}
            <AnalyticsCards />

            {/* Charts */}
            <DashboardCharts />
          </div>
        </DashboardLayout>
      </MainLayout>
    </AuthGuard>
  )
}
