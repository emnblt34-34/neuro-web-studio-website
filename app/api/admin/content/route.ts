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
    const { data } = await supabase.from("site_content").select("*")

    const content: { [key: string]: object } = {}
    data?.forEach((row) => {
      content[row.page_name] = row.content
    })

    return NextResponse.json(content)
  } catch (error) {
    console.error("Content fetch error:", error)
    return NextResponse.json({})
  }
}

export async function PUT(request: Request) {
  const cookieStore = await cookies()
  const session = cookieStore.get("admin_session")

  if (session?.value !== "authenticated") {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
  }

  try {
    const { page, content } = await request.json()
    const supabase = await createClient()

    const { error } = await supabase
      .from("site_content")
      .upsert({ page_name: page, content, updated_at: new Date().toISOString() }, { onConflict: "page_name" })

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Content update error:", error)
    return NextResponse.json({ error: "Failed to update content" }, { status: 500 })
  }
}
