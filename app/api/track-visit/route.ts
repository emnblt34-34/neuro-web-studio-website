import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  try {
    const { pagePath, userAgent } = await request.json()
    const supabase = await createClient()

    await supabase.from("page_visits").insert({
      page_path: pagePath || "/",
      user_agent: userAgent || null,
      visited_at: new Date().toISOString(),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Track visit error:", error)
    return NextResponse.json({ error: "Failed to track visit" }, { status: 500 })
  }
}
