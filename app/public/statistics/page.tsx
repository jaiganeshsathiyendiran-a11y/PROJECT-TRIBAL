import { PublicLayout } from "@/components/public/public-layout"
import { PublicStatistics } from "@/components/public/public-statistics"

export default function PublicStatisticsPage() {
  return (
    <PublicLayout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance mb-4">Public Statistics</h1>
          <p className="text-muted-foreground max-w-3xl">
            Comprehensive statistics and analytics about Forest Rights Act implementation, claim processing, and
            community participation across India. All data is updated in real-time to ensure transparency.
          </p>
        </div>

        {/* Statistics Content */}
        <PublicStatistics />
      </div>
    </PublicLayout>
  )
}
