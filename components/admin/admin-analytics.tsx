"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Eye, TrendingUp, Calendar } from "lucide-react"

interface AnalyticsData {
  todayVisits: number
  weekVisits: number
  monthVisits: number
  totalVisits: number
  pageBreakdown: { page: string; count: number }[]
  dailyVisits: { date: string; count: number }[]
}

export function AdminAnalytics() {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      const res = await fetch("/api/admin/analytics")
      const analyticsData = await res.json()
      setData(analyticsData)
    } catch (error) {
      console.error("Failed to fetch analytics:", error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
        <p className="text-muted-foreground">Track your website visitors and page views</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Today</CardTitle>
            <Calendar className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data?.todayVisits || 0}</div>
            <p className="text-xs text-muted-foreground">visitors today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data?.weekVisits || 0}</div>
            <p className="text-xs text-muted-foreground">visitors this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <Users className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data?.monthVisits || 0}</div>
            <p className="text-xs text-muted-foreground">visitors this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total</CardTitle>
            <Eye className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data?.totalVisits || 0}</div>
            <p className="text-xs text-muted-foreground">all time visitors</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Visits Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Visits (Last 7 Days)</CardTitle>
            <CardDescription>Number of visitors per day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data?.dailyVisits?.map((day) => (
                <div key={day.date} className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground w-24">{day.date}</span>
                  <div className="flex-1 bg-muted rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-primary h-full rounded-full transition-all"
                      style={{
                        width: `${Math.min((day.count / Math.max(...(data?.dailyVisits?.map((d) => d.count) || [1]))) * 100, 100)}%`,
                      }}
                    />
                  </div>
                  <span className="text-sm font-medium w-12 text-right">{day.count}</span>
                </div>
              ))}
              {(!data?.dailyVisits || data.dailyVisits.length === 0) && (
                <p className="text-muted-foreground text-center py-4">No data available yet</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Page Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Page Breakdown</CardTitle>
            <CardDescription>Visits per page</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data?.pageBreakdown?.map((page) => (
                <div key={page.page} className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground w-24 truncate">{page.page}</span>
                  <div className="flex-1 bg-muted rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-blue-500 h-full rounded-full transition-all"
                      style={{
                        width: `${Math.min((page.count / Math.max(...(data?.pageBreakdown?.map((p) => p.count) || [1]))) * 100, 100)}%`,
                      }}
                    />
                  </div>
                  <span className="text-sm font-medium w-12 text-right">{page.count}</span>
                </div>
              ))}
              {(!data?.pageBreakdown || data.pageBreakdown.length === 0) && (
                <p className="text-muted-foreground text-center py-4">No data available yet</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
