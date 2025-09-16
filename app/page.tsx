"use client"

import { useAuth } from "@/lib/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { MapPin, Users, FileText, BarChart3, Shield, Globe } from "lucide-react"

export default function HomePage() {
  const { user } = useAuth()

  if (user) {
    // Redirect authenticated users to dashboard
    window.location.href = "/dashboard"
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-primary">FRA Atlas</h1>
              <p className="text-sm text-muted-foreground">WebGIS Decision Support System</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/auth/login">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link href="/auth/register">
              <Button>Register</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-4xl font-bold text-balance mb-6">
          AI-Powered Forest Rights Act Atlas & WebGIS Decision Support System
        </h2>
        <p className="text-xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto">
          Transparent, efficient, and data-driven forest rights claim management system empowering tribal communities,
          government officials, and NGOs with comprehensive geospatial analysis and decision support tools.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/auth/register">
            <Button size="lg" className="w-full sm:w-auto">
              Get Started
            </Button>
          </Link>
          <Link href="/public">
            <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
              Explore Public Portal
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">Key Features</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <MapPin className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Interactive WebGIS</CardTitle>
              <CardDescription>
                Advanced geospatial mapping with forest boundaries, village locations, and claim overlays
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <BarChart3 className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Analytics Dashboard</CardTitle>
              <CardDescription>Comprehensive analytics and reporting for informed decision-making</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <FileText className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Claim Management</CardTitle>
              <CardDescription>Streamlined forest rights claim submission, tracking, and processing</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Multi-Role Access</CardTitle>
              <CardDescription>
                Role-based access for government officials, tribal communities, and NGOs
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Secure & Compliant</CardTitle>
              <CardDescription>Enterprise-grade security with audit trails and compliance features</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Globe className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Public Transparency</CardTitle>
              <CardDescription>Open data portal for public access to non-sensitive information</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 FRA Atlas & WebGIS Decision Support System. Built for transparent forest rights management.</p>
        </div>
      </footer>
    </div>
  )
}
