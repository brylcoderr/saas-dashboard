"use client"

import { useState, useEffect } from "react"
import { Activity, CreditCard, DollarSign, Download, Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { AddUserModal, GenerateReportModal } from "@/components/interactive-modals"
import { InteractiveChart } from "@/components/interactive-chart"
import { DashboardLayout } from "@/components/dashboard-layout"

// Chart components
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// Mock data generators for real-time updates
const generateRevenueData = () => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
  return months.map((month) => ({
    month,
    revenue: Math.floor(Math.random() * 5000) + 15000,
    subscriptions: Math.floor(Math.random() * 200) + 800,
  }))
}

const generateActivityData = () => {
  const hours = Array.from({ length: 24 }, (_, i) => `${i}:00`)
  return hours.map((hour) => ({
    hour,
    users: Math.floor(Math.random() * 100) + 50,
  }))
}

const generateRecentTransactions = () => {
  const customers = ["Alice Johnson", "Bob Smith", "Carol Davis", "David Wilson", "Eva Brown"]
  const amounts = [299, 199, 99, 499, 399]

  return customers.map((customer, index) => ({
    id: `txn_${index + 1}`,
    customer,
    email: `${customer.toLowerCase().replace(" ", ".")}@example.com`,
    amount: amounts[index] + Math.floor(Math.random() * 100),
    status: Math.random() > 0.2 ? "completed" : "pending",
    date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
  }))
}

export default function Overview() {
  const [revenueData, setRevenueData] = useState(generateRevenueData())
  const [activityData, setActivityData] = useState(generateActivityData())
  const [transactions, setTransactions] = useState(generateRecentTransactions())
  const [metrics, setMetrics] = useState({
    totalRevenue: 45231.89,
    subscriptions: 2350,
    sales: 12234,
    activeUsers: 573,
  })

  const [selectedTransaction, setSelectedTransaction] = useState<string | null>(null)
  const [filterStatus, setFilterStatus] = useState<"all" | "completed" | "pending">("all")

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        totalRevenue: prev.totalRevenue + Math.random() * 100 - 50,
        subscriptions: prev.subscriptions + Math.floor(Math.random() * 5) - 2,
        sales: prev.sales + Math.floor(Math.random() * 10) - 5,
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 20) - 10,
      }))

      setActivityData(generateActivityData())

      if (Math.random() > 0.7) {
        setTransactions(generateRecentTransactions())
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const chartConfig = {
    revenue: {
      label: "Revenue",
      color: "hsl(var(--chart-1))",
    },
    subscriptions: {
      label: "Subscriptions",
      color: "hsl(var(--chart-2))",
    },
    users: {
      label: "Active Users",
      color: "hsl(var(--chart-3))",
    },
  }

  return (
    <DashboardLayout>
      {/* Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${metrics.totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+20.1%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Subscriptions</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{metrics.subscriptions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+180.1%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sales</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{metrics.sales.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+19%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Now</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{metrics.activeUsers}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+201</span> since last hour
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <InteractiveChart data={revenueData} config={chartConfig} />

        <Card className="col-span-3 transition-all duration-200 hover:shadow-lg">
          <CardHeader>
            <CardTitle>User Activity</CardTitle>
            <CardDescription>Active users throughout the day</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activityData.slice(-12)}>
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="users" fill="hsl(var(--chart-3))" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>You made 265 sales this month.</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <Button
                variant={filterStatus === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("all")}
              >
                All
              </Button>
              <Button
                variant={filterStatus === "completed" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("completed")}
              >
                Completed
              </Button>
              <Button
                variant={filterStatus === "pending" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("pending")}
              >
                Pending
              </Button>
            </div>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions
                .filter((transaction) => filterStatus === "all" || transaction.status === filterStatus)
                .map((transaction) => (
                  <TableRow
                    key={transaction.id}
                    className={`cursor-pointer transition-all duration-200 hover:bg-muted/50 ${
                      selectedTransaction === transaction.id ? "bg-muted" : ""
                    }`}
                    onClick={() =>
                      setSelectedTransaction(selectedTransaction === transaction.id ? null : transaction.id)
                    }
                  >
                    <TableCell className="font-medium">{transaction.customer}</TableCell>
                    <TableCell>{transaction.email}</TableCell>
                    <TableCell>${transaction.amount}</TableCell>
                    <TableCell>
                      <Badge variant={transaction.status === "completed" ? "default" : "secondary"}>
                        {transaction.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{transaction.date}</TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Performance Metrics</CardTitle>
            <CardDescription>Key performance indicators</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Conversion Rate</span>
                <span>3.2%</span>
              </div>
              <Progress value={32} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Customer Satisfaction</span>
                <span>4.8/5</span>
              </div>
              <Progress value={96} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Server Uptime</span>
                <span>99.9%</span>
              </div>
              <Progress value={99.9} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used actions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <AddUserModal />
            <GenerateReportModal />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
