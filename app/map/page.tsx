import { AuthGuard } from "@/lib/auth/auth-guard"
import { WebGISMap } from "@/components/map/webgis-map"

export default function MapPage() {
  return (
    <AuthGuard>
      <div className="h-screen flex flex-col">
        {/* Header */}
        <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-primary">WebGIS Map Interface</h1>
              <p className="text-sm text-muted-foreground">Interactive forest rights mapping and analysis</p>
            </div>
          </div>
        </header>

        {/* Map Container */}
        <main className="flex-1 overflow-hidden">
          <WebGISMap />
        </main>
      </div>
    </AuthGuard>
  )
}
