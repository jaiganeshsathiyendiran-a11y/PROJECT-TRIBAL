import { AuthGuard } from "@/lib/auth/auth-guard"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { DecisionSupportPanel } from "@/components/ai/decision-support-panel"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

// Mock claim data
const mockClaimData = {
  id: "1",
  applicationNumber: "FRA-2024-MP-001",
  claimType: "individual",
  claimantName: "Ramesh Kumar",
  village: "Bamhani",
  district: "Mandla",
  state: "Madhya Pradesh",
  area: 2.5,
  status: "pending",
}

export default function ClaimDetailPage({ params }: { params: { id: string } }) {
  return (
    <AuthGuard requiredRoles={["admin", "government"]}>
      <DashboardLayout>
        <div className="p-6 space-y-6">
          {/* Claim Header */}
          <div>
            <h1 className="text-2xl font-bold">Claim Details</h1>
            <p className="text-muted-foreground">Application: {mockClaimData.applicationNumber}</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Claim Information */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Claim Information</CardTitle>
                  <CardDescription>Basic details about this forest rights claim</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <div className="text-sm text-muted-foreground">Claimant Name</div>
                    <div className="font-medium">{mockClaimData.claimantName}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Claim Type</div>
                    <div className="font-medium capitalize">{mockClaimData.claimType}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Location</div>
                    <div className="font-medium">
                      {mockClaimData.village}, {mockClaimData.district}, {mockClaimData.state}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Area</div>
                    <div className="font-medium">{mockClaimData.area} hectares</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI Decision Support */}
            <div className="lg:col-span-2">
              <DecisionSupportPanel
                claimData={mockClaimData}
               \
