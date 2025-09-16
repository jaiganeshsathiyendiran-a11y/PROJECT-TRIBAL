import { PublicLayout } from "@/components/public/public-layout"
import { ClaimLookup } from "@/components/public/claim-lookup"

export default function PublicClaimsPage() {
  return (
    <PublicLayout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance mb-4">Claim Status Lookup</h1>
          <p className="text-muted-foreground max-w-3xl">
            Check the status of your Forest Rights Act claim using your application number or claim ID. This service
            provides real-time updates on your claim's progress through the review process.
          </p>
        </div>

        {/* Claim Lookup Component */}
        <ClaimLookup />
      </div>
    </PublicLayout>
  )
}
