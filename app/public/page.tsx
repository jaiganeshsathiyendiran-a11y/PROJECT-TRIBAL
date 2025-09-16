import { PublicLayout } from "@/components/public/public-layout"
import { PublicStatistics } from "@/components/public/public-statistics"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, FileText, BarChart3, Users, ArrowRight, Shield, Globe, Clock } from "lucide-react"
import Link from "next/link"

export default function PublicHomePage() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-balance mb-6">
              Forest Rights Act Atlas
              <span className="block text-2xl text-muted-foreground mt-2">Public Transparency Portal</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance mb-8">
              Access transparent information about forest rights claims, view public statistics, and track the progress
              of the Forest Rights Act implementation across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/public/statistics">
                <Button size="lg" className="w-full sm:w-auto">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  View Statistics
                </Button>
              </Link>
              <Link href="/public/map">
                <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                  <MapPin className="mr-2 h-5 w-5" />
                  Explore Map
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-4">
            <Card>
              <CardContent className="flex items-center p-6">
                <FileText className="h-8 w-8 text-primary mr-4" />
                <div>
                  <div className="text-2xl font-bold">1,247</div>
                  <p className="text-sm text-muted-foreground">Total Claims</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center p-6">
                <Users className="h-8 w-8 text-green-600 mr-4" />
                <div>
                  <div className="text-2xl font-bold">98</div>
                  <p className="text-sm text-muted-foreground">Villages Participating</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center p-6">
                <Shield className="h-8 w-8 text-blue-600 mr-4" />
                <div>
                  <div className="text-2xl font-bold">63.3%</div>
                  <p className="text-sm text-muted-foreground">Approval Rate</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="flex items-center p-6">
                <Clock className="h-8 w-8 text-yellow-600 mr-4" />
                <div>
                  <div className="text-2xl font-bold">45</div>
                  <p className="text-sm text-muted-foreground">Avg. Processing Days</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Transparency Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Access comprehensive information about forest rights implementation with our transparent and accessible
              public portal.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <BarChart3 className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Public Statistics</CardTitle>
                <CardDescription>
                  View comprehensive statistics about claims, approvals, and forest rights implementation across states.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/public/statistics">
                  <Button variant="outline" className="w-full bg-transparent">
                    View Statistics <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Globe className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Interactive Map</CardTitle>
                <CardDescription>
                  Explore forest areas, village locations, and claim distributions through our public mapping interface.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/public/map">
                  <Button variant="outline" className="w-full bg-transparent">
                    Explore Map <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Claim Lookup</CardTitle>
                <CardDescription>
                  Look up the status of forest rights claims using claim ID or application number.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/public/claims">
                  <Button variant="outline" className="w-full bg-transparent">
                    Lookup Claims <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Recent Statistics Preview */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Latest Statistics</h2>
            <p className="text-muted-foreground">Real-time data on forest rights implementation</p>
          </div>
          <PublicStatistics />
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Get Involved</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Learn more about forest rights, access resources, or register to participate in the transparent forest
            rights management system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/public/resources">
              <Button variant="outline" size="lg" className="bg-transparent">
                Learn About FRA
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button size="lg">Register Now</Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
