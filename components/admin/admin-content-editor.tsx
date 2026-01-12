"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Save, RefreshCw } from "lucide-react"

interface PageContent {
  [key: string]: string
}

interface ContentData {
  [pageName: string]: PageContent
}

const pageFields: { [key: string]: { label: string; type: "input" | "textarea" }[] } = {
  home: [
    { label: "heroTitle", type: "input" },
    { label: "heroSubtitle", type: "textarea" },
    { label: "aboutTitle", type: "input" },
    { label: "aboutDescription", type: "textarea" },
  ],
  services: [
    { label: "title", type: "input" },
    { label: "subtitle", type: "textarea" },
  ],
  portfolio: [
    { label: "title", type: "input" },
    { label: "subtitle", type: "textarea" },
  ],
  pricing: [
    { label: "title", type: "input" },
    { label: "subtitle", type: "textarea" },
  ],
  contact: [
    { label: "title", type: "input" },
    { label: "subtitle", type: "textarea" },
  ],
}

export function AdminContentEditor() {
  const [content, setContent] = useState<ContentData>({})
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  useEffect(() => {
    fetchContent()
  }, [])

  const fetchContent = async () => {
    try {
      const res = await fetch("/api/admin/content")
      const data = await res.json()
      setContent(data)
    } catch (error) {
      console.error("Failed to fetch content:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleContentChange = (page: string, field: string, value: string) => {
    setContent((prev) => ({
      ...prev,
      [page]: {
        ...prev[page],
        [field]: value,
      },
    }))
  }

  const handleSave = async (page: string) => {
    setIsSaving(true)
    setMessage(null)

    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page, content: content[page] }),
      })

      if (res.ok) {
        setMessage({ type: "success", text: `${page} content saved successfully!` })
      } else {
        throw new Error("Failed to save")
      }
    } catch (error) {
      setMessage({ type: "error", text: "Failed to save content" })
    } finally {
      setIsSaving(false)
      setTimeout(() => setMessage(null), 3000)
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
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Content Editor</h2>
          <p className="text-muted-foreground">Edit your website content</p>
        </div>
        <Button variant="outline" onClick={fetchContent}>
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
      </div>

      {message && (
        <div
          className={`p-4 rounded-lg ${
            message.type === "success" ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
          }`}
        >
          {message.text}
        </div>
      )}

      <Tabs defaultValue="home">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="home">Home</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="pricing">Pricing</TabsTrigger>
          <TabsTrigger value="contact">Contact</TabsTrigger>
        </TabsList>

        {Object.keys(pageFields).map((page) => (
          <TabsContent key={page} value={page}>
            <Card>
              <CardHeader>
                <CardTitle className="capitalize">{page} Page</CardTitle>
                <CardDescription>Edit the content for your {page} page</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {pageFields[page].map((field) => (
                  <div key={field.label} className="space-y-2">
                    <Label htmlFor={`${page}-${field.label}`} className="capitalize">
                      {field.label.replace(/([A-Z])/g, " $1").trim()}
                    </Label>
                    {field.type === "input" ? (
                      <Input
                        id={`${page}-${field.label}`}
                        value={content[page]?.[field.label] || ""}
                        onChange={(e) => handleContentChange(page, field.label, e.target.value)}
                      />
                    ) : (
                      <Textarea
                        id={`${page}-${field.label}`}
                        value={content[page]?.[field.label] || ""}
                        onChange={(e) => handleContentChange(page, field.label, e.target.value)}
                        rows={3}
                      />
                    )}
                  </div>
                ))}
                <Button onClick={() => handleSave(page)} disabled={isSaving}>
                  <Save className="w-4 h-4 mr-2" />
                  {isSaving ? "Saving..." : "Save Changes"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
