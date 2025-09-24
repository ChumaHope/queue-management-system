export interface AnalyticsData {
  dailyStats: DailyStats[]
  serviceMetrics: ServiceMetrics[]
  staffPerformance: StaffPerformance[]
  customerSatisfaction: SatisfactionData[]
  peakHours: PeakHourData[]
  waitTimeAnalysis: WaitTimeAnalysis
}

export interface DailyStats {
  date: string
  totalCustomers: number
  averageWaitTime: number
  serviceCompletions: number
  peakWaitTime: number
}

export interface ServiceMetrics {
  serviceType: string
  totalRequests: number
  averageServiceTime: number
  customerSatisfaction: number
  completionRate: number
}

export interface StaffPerformance {
  staffId: string
  staffName: string
  customersServed: number
  averageServiceTime: number
  efficiency: number
  rating: number
}

export interface SatisfactionData {
  date: string
  rating: number
  feedback: string
  serviceType: string
}

export interface PeakHourData {
  hour: number
  customerCount: number
  averageWaitTime: number
}

export interface WaitTimeAnalysis {
  overall: {
    average: number
    median: number
    percentile95: number
  }
  byService: Record<
    string,
    {
      average: number
      median: number
      percentile95: number
    }
  >
}

export class AnalyticsService {
  private static instance: AnalyticsService

  private constructor() {}

  static getInstance(): AnalyticsService {
    if (!AnalyticsService.instance) {
      AnalyticsService.instance = new AnalyticsService()
    }
    return AnalyticsService.instance
  }

  generateAnalyticsData(): AnalyticsData {
    return {
      dailyStats: this.generateDailyStats(),
      serviceMetrics: this.generateServiceMetrics(),
      staffPerformance: this.generateStaffPerformance(),
      customerSatisfaction: this.generateSatisfactionData(),
      peakHours: this.generatePeakHours(),
      waitTimeAnalysis: this.generateWaitTimeAnalysis(),
    }
  }

  private generateDailyStats(): DailyStats[] {
    const stats: DailyStats[] = []
    const today = new Date()

    for (let i = 29; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)

      stats.push({
        date: date.toISOString().split("T")[0],
        totalCustomers: Math.floor(Math.random() * 200) + 50,
        averageWaitTime: Math.floor(Math.random() * 20) + 5,
        serviceCompletions: Math.floor(Math.random() * 180) + 45,
        peakWaitTime: Math.floor(Math.random() * 45) + 15,
      })
    }

    return stats
  }

  private generateServiceMetrics(): ServiceMetrics[] {
    const services = ["account_opening", "loan_inquiry", "general_banking", "investment"]

    return services.map((service) => ({
      serviceType: service,
      totalRequests: Math.floor(Math.random() * 500) + 100,
      averageServiceTime: Math.floor(Math.random() * 15) + 5,
      customerSatisfaction: Math.random() * 2 + 3, // 3-5 rating
      completionRate: Math.random() * 0.15 + 0.85, // 85-100%
    }))
  }

  private generateStaffPerformance(): StaffPerformance[] {
    const staff = [
      { id: "staff_1", name: "Alice Johnson" },
      { id: "staff_2", name: "Bob Smith" },
      { id: "staff_3", name: "Carol Davis" },
      { id: "staff_4", name: "David Wilson" },
      { id: "staff_5", name: "Eva Brown" },
    ]

    return staff.map((member) => ({
      staffId: member.id,
      staffName: member.name,
      customersServed: Math.floor(Math.random() * 50) + 20,
      averageServiceTime: Math.floor(Math.random() * 10) + 8,
      efficiency: Math.random() * 0.3 + 0.7, // 70-100%
      rating: Math.random() * 1.5 + 3.5, // 3.5-5 rating
    }))
  }

  private generateSatisfactionData(): SatisfactionData[] {
    const feedback = [
      "Excellent service, very professional",
      "Quick and efficient",
      "Staff was very helpful",
      "Could improve wait times",
      "Great experience overall",
      "Very satisfied with the service",
    ]

    const data: SatisfactionData[] = []
    const today = new Date()

    for (let i = 0; i < 50; i++) {
      const date = new Date(today)
      date.setDate(date.getDate() - Math.floor(Math.random() * 30))

      data.push({
        date: date.toISOString().split("T")[0],
        rating: Math.floor(Math.random() * 3) + 3, // 3-5 rating
        feedback: feedback[Math.floor(Math.random() * feedback.length)],
        serviceType: ["account_opening", "loan_inquiry", "general_banking", "investment"][
          Math.floor(Math.random() * 4)
        ],
      })
    }

    return data
  }

  private generatePeakHours(): PeakHourData[] {
    const hours: PeakHourData[] = []

    for (let hour = 9; hour <= 17; hour++) {
      let customerCount = Math.floor(Math.random() * 30) + 10

      // Simulate lunch rush and afternoon peak
      if (hour === 12 || hour === 13) {
        customerCount += Math.floor(Math.random() * 20) + 15
      }
      if (hour === 15 || hour === 16) {
        customerCount += Math.floor(Math.random() * 15) + 10
      }

      hours.push({
        hour,
        customerCount,
        averageWaitTime: Math.floor(Math.random() * 15) + 5,
      })
    }

    return hours
  }

  private generateWaitTimeAnalysis(): WaitTimeAnalysis {
    const services = ["account_opening", "loan_inquiry", "general_banking", "investment"]
    const byService: Record<string, any> = {}

    services.forEach((service) => {
      byService[service] = {
        average: Math.floor(Math.random() * 15) + 8,
        median: Math.floor(Math.random() * 12) + 6,
        percentile95: Math.floor(Math.random() * 25) + 20,
      }
    })

    return {
      overall: {
        average: Math.floor(Math.random() * 12) + 10,
        median: Math.floor(Math.random() * 10) + 8,
        percentile95: Math.floor(Math.random() * 20) + 25,
      },
      byService,
    }
  }

  exportAnalytics(format: "json" | "csv" = "json"): string {
    const data = this.generateAnalyticsData()

    if (format === "json") {
      return JSON.stringify(data, null, 2)
    }

    // Simple CSV export for daily stats
    const csvHeaders = "Date,Total Customers,Average Wait Time,Service Completions,Peak Wait Time\n"
    const csvData = data.dailyStats
      .map(
        (stat) =>
          `${stat.date},${stat.totalCustomers},${stat.averageWaitTime},${stat.serviceCompletions},${stat.peakWaitTime}`,
      )
      .join("\n")

    return csvHeaders + csvData
  }
}
