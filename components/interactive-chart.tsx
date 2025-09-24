"use client"

import { useState } from "react"
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { ChartContainer } from "@/components/ui/chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Calendar } from "lucide-react"

interface InteractiveChartProps {
  data: Array<{ month: string; revenue: number; subscriptions: number }>
  config: any
}

export function InteractiveChart({ data, config }: InteractiveChartProps) {
  const [selectedDataPoint, setSelectedDataPoint] = useState<any>(null)
  const [activeMetric, setActiveMetric] = useState<"revenue" | "subscriptions">("revenue")

  const handleChartClick = (data: any) => {
    if (data && data.activePayload) {
      setSelectedDataPoint(data.activePayload[0].payload)
    }
  }

  const currentValue = data[data.length - 1]?.[activeMetric] || 0
  const previousValue = data[data.length - 2]?.[activeMetric] || 0
  const trend = currentValue > previousValue ? "up" : "down"
  const trendPercentage = (((currentValue - previousValue) / previousValue) * 100).toFixed(1)

  return (
    <Card className="col-span-4 transition-all duration-200 hover:shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue and subscription growth</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button
              variant={activeMetric === "revenue" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveMetric("revenue")}
            >
              Revenue
            </Button>
            <Button
              variant={activeMetric === "subscriptions" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveMetric("subscriptions")}
            >
              Subscriptions
            </Button>
          </div>
        </div>

        {selectedDataPoint && (
          <div className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
            <Calendar className="h-4 w-4" />
            <span className="font-medium">{selectedDataPoint.month}</span>
            <Badge variant="secondary">Revenue: ${selectedDataPoint.revenue.toLocaleString()}</Badge>
            <Badge variant="secondary">Subscriptions: {selectedDataPoint.subscriptions.toLocaleString()}</Badge>
          </div>
        )}

        <div className="flex items-center gap-2">
          {trend === "up" ? (
            <TrendingUp className="h-4 w-4 text-green-600" />
          ) : (
            <TrendingDown className="h-4 w-4 text-red-600" />
          )}
          <span className={`text-sm font-medium ${trend === "up" ? "text-green-600" : "text-red-600"}`}>
            {trendPercentage}% from last month
          </span>
        </div>
      </CardHeader>
      <CardContent className="pl-2">
        <ChartContainer config={config} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} onClick={handleChartClick}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-background border rounded-lg p-3 shadow-lg">
                        <p className="font-medium">{label}</p>
                        {payload.map((entry, index) => (
                          <p key={index} style={{ color: entry.color }}>
                            {entry.name}: {entry.value?.toLocaleString()}
                          </p>
                        ))}
                      </div>
                    )
                  }
                  return null
                }}
              />
              <Area
                type="monotone"
                dataKey={activeMetric}
                stackId="1"
                stroke={`hsl(var(--chart-${activeMetric === "revenue" ? "1" : "2"}))`}
                fill={`hsl(var(--chart-${activeMetric === "revenue" ? "1" : "2"}))`}
                fillOpacity={0.6}
                className="cursor-pointer transition-all duration-200 hover:fillOpacity-80"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
