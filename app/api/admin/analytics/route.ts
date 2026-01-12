import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { createClient } from "@/lib/supabase/server"

export async function GET() {
  const cookieStore = await cookies()
  const session = cookieStore.get("admin_session")

  if (session?.value !== "authenticated") {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
  }

  try {
    const supabase = await createClient()
    const now = new Date()
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString()
    const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString()
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

    // Get today's visits
    const { count: todayVisits } = await supabase
      .from("page_visits")
      .select("*", { count: "exact", head: true })
      .gte("visited_at", todayStart)

    // Get this week's visits
    const { count: weekVisits } = await supabase
      .from("page_visits")
      .select("*", { count: "exact", head: true })
      .gte("visited_at", weekStart)

    // Get this month's visits
    const { count: monthVisits } = await supabase
      .from("page_visits")
      .select("*", { count: "exact", head: true })
      .gte("visited_at", monthStart)

    // Get total visits
    const { count: totalVisits } = await supabase.from("page_visits").select("*", { count: "exact", head: true })

    // Get page breakdown
    const { data: pageData } = await supabase.from("page_visits").select("page_path")

    const pageBreakdown: { [key: string]: number } = {}
    pageData?.forEach((visit) => {
      const page = visit.page_path || "/"
      pageBreakdown[page] = (pageBreakdown[page] || 0) + 1
    })

    const pageBreakdownArray = Object.entries(pageBreakdown)
      .map(([page, count]) => ({ page, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)

    // Get daily visits for last 7 days
    const dailyVisits: { date: string; count: number }[] = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000)
      const dateStr = date.toISOString().split("T")[0]
      const startOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate()).toISOString()
      const endOfDay = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1).toISOString()

      const { count } = await supabase
        .from("page_visits")
        .select("*", { count: "exact", head: true })
        .gte("visited_at", startOfDay)
        .lt("visited_at", endOfDay)

      dailyVisits.push({ date: dateStr, count: count || 0 })
    }

    return NextResponse.json({
      todayVisits: todayVisits || 0,
      weekVisits: weekVisits || 0,
      monthVisits: monthVisits || 0,
      totalVisits: totalVisits || 0,
      pageBreakdown: pageBreakdownArray,
      dailyVisits,
    })
  } catch (error) {
    console.error("Analytics error:", error)
    return NextResponse.json({
      todayVisits: 0,
      weekVisits: 0,
      monthVisits: 0,
      totalVisits: 0,
      pageBreakdown: [],
      dailyVisits: [],
    })
  }
}
