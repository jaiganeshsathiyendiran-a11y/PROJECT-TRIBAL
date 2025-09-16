export interface ClaimAnalysis {
  claimId: string
  riskScore: number // 0-100, higher = more risk
  recommendations: string[]
  complianceIssues: string[]
  documentCompleteness: number // 0-100 percentage
  processingPriority: "low" | "medium" | "high" | "urgent"
  estimatedProcessingDays: number
  similarCases: string[]
  confidence: number // 0-100, AI confidence in analysis
}

export interface DecisionRecommendation {
  action: "approve" | "reject" | "request_more_info" | "field_verification"
  confidence: number
  reasoning: string[]
  requiredDocuments?: string[]
  nextSteps: string[]
}

export interface AIInsight {
  id: string
  type: "trend" | "anomaly" | "recommendation" | "alert"
  title: string
  description: string
  severity: "low" | "medium" | "high"
  actionable: boolean
  data?: any
  createdAt: Date
}

// Mock AI analysis functions (in production, these would call actual AI services)
export async function analyzeClaimWithAI(claimData: any): Promise<ClaimAnalysis> {
  // Simulate AI processing delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Mock analysis based on claim data
  const riskScore = Math.floor(Math.random() * 100)
  const documentCompleteness = Math.floor(Math.random() * 40) + 60 // 60-100%

  const analysis: ClaimAnalysis = {
    claimId: claimData.id,
    riskScore,
    recommendations: [
      "Verify land survey documents with revenue records",
      "Cross-check claimant identity with Aadhaar database",
      "Conduct field verification within 15 days",
      riskScore > 70 ? "Flag for detailed review due to high risk score" : "Standard processing recommended",
    ],
    complianceIssues:
      riskScore > 50
        ? ["Missing GPS coordinates", "Incomplete family details", "Land use certificate required"]
        : ["Minor formatting issues in application"],
    documentCompleteness,
    processingPriority: riskScore > 80 ? "urgent" : riskScore > 60 ? "high" : riskScore > 40 ? "medium" : "low",
    estimatedProcessingDays: Math.floor(Math.random() * 30) + 15, // 15-45 days
    similarCases: [`FRA-2024-${Math.floor(Math.random() * 1000)}`, `FRA-2024-${Math.floor(Math.random() * 1000)}`],
    confidence: Math.floor(Math.random() * 20) + 80, // 80-100%
  }

  return analysis
}

export async function generateDecisionRecommendation(
  claimData: any,
  analysis: ClaimAnalysis,
): Promise<DecisionRecommendation> {
  await new Promise((resolve) => setTimeout(resolve, 500))

  let action: DecisionRecommendation["action"]
  let reasoning: string[]

  if (analysis.riskScore < 30 && analysis.documentCompleteness > 90) {
    action = "approve"
    reasoning = [
      "Low risk score indicates minimal compliance issues",
      "Documentation is complete and verified",
      "Similar approved cases found in database",
      "Meets all FRA eligibility criteria",
    ]
  } else if (analysis.riskScore > 70 || analysis.documentCompleteness < 60) {
    action = "request_more_info"
    reasoning = [
      "High risk score requires additional verification",
      "Documentation incomplete - missing critical documents",
      "Compliance issues need to be addressed",
      "Additional information required for proper assessment",
    ]
  } else if (analysis.riskScore > 50) {
    action = "field_verification"
    reasoning = [
      "Moderate risk score requires field verification",
      "Land boundaries need physical verification",
      "Community consultation recommended",
      "On-ground assessment will provide clarity",
    ]
  } else {
    action = "approve"
    reasoning = [
      "Risk assessment within acceptable limits",
      "Documentation meets minimum requirements",
      "Standard approval process recommended",
    ]
  }

  return {
    action,
    confidence: analysis.confidence,
    reasoning,
    requiredDocuments:
      action === "request_more_info"
        ? ["Updated land survey", "Community resolution", "Identity verification"]
        : undefined,
    nextSteps: [
      action === "approve" ? "Generate approval certificate" : "Send notification to claimant",
      "Update claim status in system",
      "Schedule follow-up if required",
    ],
  }
}

export async function generateAIInsights(): Promise<AIInsight[]> {
  await new Promise((resolve) => setTimeout(resolve, 800))

  const insights: AIInsight[] = [
    {
      id: "1",
      type: "trend",
      title: "Increasing Claim Submissions in Tribal Areas",
      description: "40% increase in individual forest rights claims from tribal communities in the last quarter",
      severity: "medium",
      actionable: true,
      data: { increase: 40, region: "tribal_areas", timeframe: "last_quarter" },
      createdAt: new Date(),
    },
    {
      id: "2",
      type: "anomaly",
      title: "Unusual Processing Delays in Madhya Pradesh",
      description: "Average processing time has increased by 25 days in MP region, investigation recommended",
      severity: "high",
      actionable: true,
      data: { delay: 25, region: "Madhya Pradesh", affected_claims: 45 },
      createdAt: new Date(),
    },
    {
      id: "3",
      type: "recommendation",
      title: "Optimize Document Verification Process",
      description:
        "AI analysis suggests implementing automated document verification could reduce processing time by 30%",
      severity: "medium",
      actionable: true,
      data: { potential_savings: "30%", implementation_effort: "medium" },
      createdAt: new Date(),
    },
    {
      id: "4",
      type: "alert",
      title: "High Volume of Incomplete Applications",
      description: "65% of recent submissions are missing required documents, consider improving application guidance",
      severity: "high",
      actionable: true,
      data: { incomplete_rate: 65, suggested_action: "improve_guidance" },
      createdAt: new Date(),
    },
  ]

  return insights
}
