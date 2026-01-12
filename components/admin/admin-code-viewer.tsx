"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Copy, Check, FileCode } from "lucide-react"

const codeFiles = [
  { name: "app/page.tsx", label: "Home Page" },
  { name: "app/services/page.tsx", label: "Services Page" },
  { name: "app/portfolio/page.tsx", label: "Portfolio Page" },
  { name: "app/pricing/page.tsx", label: "Pricing Page" },
  { name: "app/contact/page.tsx", label: "Contact Page" },
  { name: "components/header.tsx", label: "Header Component" },
  { name: "components/footer.tsx", label: "Footer Component" },
  { name: "components/hero.tsx", label: "Hero Component" },
  { name: "components/about.tsx", label: "About Component" },
  { name: "components/services.tsx", label: "Services Component" },
  { name: "components/portfolio.tsx", label: "Portfolio Component" },
  { name: "components/pricing.tsx", label: "Pricing Component" },
  { name: "components/contact.tsx", label: "Contact Component" },
  { name: "components/logo.tsx", label: "Logo Component" },
  { name: "app/globals.css", label: "Global Styles" },
]

export function AdminCodeViewer() {
  const [selectedFile, setSelectedFile] = useState(codeFiles[0].name)
  const [code, setCode] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetchCode(selectedFile)
  }, [selectedFile])

  const fetchCode = async (fileName: string) => {
    setIsLoading(true)
    try {
      const res = await fetch(`/api/admin/code?file=${encodeURIComponent(fileName)}`)
      const data = await res.json()
      setCode(data.code || "// File not found")
    } catch (error) {
      setCode("// Error loading file")
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Code Viewer</h2>
        <p className="text-muted-foreground">View the source code of your website</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FileCode className="w-5 h-5" />
                Source Code
              </CardTitle>
              <CardDescription>Select a file to view its code</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Select value={selectedFile} onValueChange={setSelectedFile}>
                <SelectTrigger className="w-[250px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {codeFiles.map((file) => (
                    <SelectItem key={file.name} value={file.name}>
                      {file.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon" onClick={handleCopy}>
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="relative">
              <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm max-h-[600px] overflow-y-auto">
                <code className="text-foreground">{code}</code>
              </pre>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
